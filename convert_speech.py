import docx
import re

def convert_md_to_docx(md_path, docx_path):
    doc = docx.Document()
    
    with open(md_path, 'r', encoding='utf-8') as f:
        content = f.read()
        
    lines = content.split('\n')
    
    for line in lines:
        line = line.strip()
        if not line:
            continue
            
        if line.startswith('## '):
            doc.add_heading(line.replace('## ', ''), level=1)
        elif line.startswith('### '):
            doc.add_heading(line.replace('### ', ''), level=2)
        elif line.startswith('# '):
            doc.add_heading(line.replace('# ', ''), level=0)
        else:
            # simple bold/italic replace
            # removing markdown formatting
            line = line.replace('**', '')
            line = line.replace('*', '')
            doc.add_paragraph(line)
            
    doc.save(docx_path)
    print("Done")

if __name__ == "__main__":
    convert_md_to_docx("vibe_speech.md", "docs/vibe_speech.docx")
