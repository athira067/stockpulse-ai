import docx
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls

doc = docx.Document()
sec = doc.sections[0]
sectPr = sec._sectPr

pgBorders = parse_xml(f'''
    <w:pgBorders {nsdecls("w")} w:offsetFrom="page">
        <w:top w:val="double" w:sz="12" w:space="24" w:color="000000"/>
        <w:left w:val="double" w:sz="12" w:space="24" w:color="000000"/>
        <w:bottom w:val="double" w:sz="12" w:space="24" w:color="000000"/>
        <w:right w:val="double" w:sz="12" w:space="24" w:color="000000"/>
    </w:pgBorders>
''')
sectPr.append(pgBorders)
doc.save('test_border.docx')
print('Page border XML added successfully!')
