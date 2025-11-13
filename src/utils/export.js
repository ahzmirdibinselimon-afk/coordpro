import {saveAs} from 'file-saver'
import jsPDF from 'jspdf'
export function exportToCSV(filename,rows){
 if(!rows?.length)return
 const headers=Object.keys(rows[0])
 const csv=[headers.join(','),...rows.map(r=>headers.map(h=>JSON.stringify(r[h]||'')).join(','))].join('\n')
 saveAs(new Blob([csv],{type:'text/csv'}),filename)
}
export function exportToPDF(title,rows){
 const doc=new jsPDF()
 doc.text(title,10,10)
 let y=20
 rows.forEach(r=>{doc.text(JSON.stringify(r),10,y);y+=10;if(y>280){doc.addPage();y=20}})
 saveAs(doc.output('blob'),title+'.pdf')
}