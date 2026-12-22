// Offline exports for the printable prototype. Both use the current page boundaries.
async function downloadForms(format,pages){
  const pdf=format==='pdf'
  const name=pages[0].querySelector('h2').textContent
  const blob=pdf?await printablePdf(pages):await editableWorkbook(pages)
  const link=document.createElement('a')
  link.download=name+(pdf?'.pdf':'.xlsx')
  link.href=URL.createObjectURL(blob)
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}

async function printablePdf(pages){
  const file=await PDFLib.PDFDocument.create()
  const canvas=document.createElement('canvas')
  canvas.width=794*3
  canvas.height=1123*3
  const context=canvas.getContext('2d')
  const css=document.querySelector('style').textContent
  for(const page of pages){
    const markup=new XMLSerializer().serializeToString(page)
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="2382" height="3369" viewBox="0 0 794 1123">
      <foreignObject width="794" height="1123"><div xmlns="http://www.w3.org/1999/xhtml">
      <style>${css} article{box-shadow:none;margin:0}</style>${markup}</div></foreignObject></svg>`
    const image=new Image()
    image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
    await image.decode()
    context.fillStyle='white'
    context.fillRect(0,0,canvas.width,canvas.height)
    context.drawImage(image,0,0)
    const jpg=await file.embedJpg(canvas.toDataURL('image/jpeg',.95))
    const [width,height]=PDFLib.PageSizes.A4
    file.addPage([width,height]).drawImage(jpg,{width,height})
  }
  return new Blob([await file.save()],{type:'application/pdf'})
}

const xmlText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const office='http://schemas.openxmlformats.org/officeDocument/2006/relationships'
const spreadsheet='http://schemas.openxmlformats.org/spreadsheetml/2006/main'
const styles=`<styleSheet xmlns="${spreadsheet}">
  <fonts count="3">${[9,9,13].map((size,i)=>`<font>${i?'<b/>':''}<sz val="${size}"/><name val="Arial"/></font>`).join('')}</fonts>
  <fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>
    ${['FFE5EFEB','FFFFE7AC'].map(color=>`<fill><patternFill patternType="solid"><fgColor rgb="${color}"/></patternFill></fill>`).join('')}</fills>
  <borders count="2"><border/><border>${['left','right','top','bottom'].map(side=>`<${side} style="thin"><color rgb="FF87938F"/></${side}>`).join('')}</border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="6">${[[0,0,0],[2,0,0],[1,2,1],[0,0,1],[1,3,1],[1,0,0]].map(([font,fill,border])=>
    `<xf numFmtId="0" fontId="${font}" fillId="${fill}" borderId="${border}" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>`).join('')}</cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`

function pageRows(page){
  const rows=[]
  const add=(values,style,height)=>rows.push({values,style,height})
  add([page.querySelector('.line').innerText.replaceAll('\n','     ')],5,17)
  const title=page.querySelector('h2')
  add([title.innerText+'   ·   '+title.nextSibling.textContent.trim()],1,24)
  for(const node of page.querySelectorAll('.flow,tr,.note,.sign,.tile')){
    if(node.matches('tr')){
      const cells=Array.from(node.cells,cell=>cell.innerText)
      const header=node.cells[0].tagName==='TH'
      const lines=Math.max(...cells.map(value=>value.split('\n').length))
      const height=Math.max(lines*12+3,node.offsetHeight*.75)
      add(cells,header?2:node.matches('.changed')?4:3,height)
    }else if(node.matches('.tile')){
      add(Array.from(node.children,child=>child.innerText),node.matches('.changed')?4:3,58)
    }else{
      add([node.innerText.replaceAll('\n','      ')],5,21)
    }
  }
  add([page.querySelector('footer').innerText.replaceAll('\n','      ')],0,18)
  return rows
}

async function editableWorkbook(pages){
  const zip=new JSZip()
  const widths=Array.from(pages[0].querySelector('table')?.querySelectorAll('col') || [],col=>parseFloat(col.style.width))
  if(!widths.length) widths.push(12,65,23)
  const letter=i=>String.fromCharCode(65+i)
  const cols=widths.map((width,i)=>`<col min="${i+1}" max="${i+1}" width="${width*1.22}" customWidth="1"/>`).join('')
  const data=[],merges=[],breaks=[]
  for(const page of pages){
    if(data.length) breaks.push(`<brk id="${data.length}" min="0" max="16383" man="1"/>`)
    const rows=pageRows(page)
    const scale=Math.min(1,856/rows.reduce((sum,row)=>sum+row.height,0))
    for(const {values,style,height} of rows){
      const n=data.length+1
      if(values.length===1) merges.push(`<mergeCell ref="A${n}:${letter(widths.length-1)}${n}"/>`)
      else while(values.length<widths.length) values.push('')
      const cells=values.map((v,i)=>{
        const attrs=`r="${letter(i)}${n}" s="${style}"`
        return /^\d+(,\d+)?$/.test(v)?`<c ${attrs}><v>${v.replace(',','.')}</v></c>`:
          `<c ${attrs} t="inlineStr"><is><t xml:space="preserve">${xmlText(v)}</t></is></c>`
      })
      data.push(`<row r="${n}" ht="${(height*scale).toFixed(2)}" customHeight="1">${cells.join('')}</row>`)
    }
  }
  zip.file('[Content_Types].xml',`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
    <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
    <Default Extension="xml" ContentType="application/xml"/>
    ${[['workbook','sheet.main'],['styles','styles'],['worksheets/sheet1','worksheet']].map(([path,type])=>
      `<Override PartName="/xl/${path}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.${type}+xml"/>`).join('')}</Types>`)
  const rels=links=>`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${links.map(([type,target],i)=>
    `<Relationship Id="rId${i+1}" Type="${office}/${type}" Target="${target}"/>`).join('')}</Relationships>`
  zip.file('_rels/.rels',rels([['officeDocument','xl/workbook.xml']]))
  zip.file('xl/_rels/workbook.xml.rels',rels([['worksheet','worksheets/sheet1.xml'],['styles','styles.xml']]))
  zip.file('xl/styles.xml',styles)
  zip.file('xl/workbook.xml',`<workbook xmlns="${spreadsheet}" xmlns:r="${office}"><sheets><sheet name="${pages[0].querySelector('h2').textContent}" sheetId="1" r:id="rId1"/></sheets></workbook>`)
  zip.file('xl/worksheets/sheet1.xml',`<worksheet xmlns="${spreadsheet}">
    <sheetViews><sheetView workbookViewId="0" showGridLines="0"/></sheetViews>
    <cols>${cols}</cols><sheetData>${data.join('')}</sheetData>
    <mergeCells count="${merges.length}">${merges.join('')}</mergeCells>
    <pageMargins left="0.35" right="0.35" top="0.4" bottom="0.4" header="0.2" footer="0.2"/>
    <pageSetup paperSize="9" orientation="portrait" scale="80"/>
    ${breaks.length?`<rowBreaks count="${breaks.length}" manualBreakCount="${breaks.length}">${breaks.join('')}</rowBreaks>`:''}
  </worksheet>`)
  return zip.generateAsync({type:'blob',compression:'DEFLATE',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
}
