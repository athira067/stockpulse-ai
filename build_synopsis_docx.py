import os
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls

OUTPUT_PATH = os.path.join(os.path.dirname(__file__), '..', 'StockPulse_AI_Synopsis.docx')

def create_synopsis_docx():
    doc = docx.Document()
    
    # Configure 1.0 inch margins
    section = doc.sections[0]
    section.top_margin = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin = Inches(1.0)
    section.right_margin = Inches(1.0)
    
    # Academic double page border matching user's image exactly
    pgBorders = parse_xml(f'''
        <w:pgBorders {nsdecls("w")} w:offsetFrom="page">
            <w:top w:val="double" w:sz="12" w:space="24" w:color="000000"/>
            <w:left w:val="double" w:sz="12" w:space="24" w:color="000000"/>
            <w:bottom w:val="double" w:sz="12" w:space="24" w:color="000000"/>
            <w:right w:val="double" w:sz="12" w:space="24" w:color="000000"/>
        </w:pgBorders>
    ''')
    section._sectPr.append(pgBorders)
    
    # Title: SYNOPSIS (Centered, Times New Roman, 16pt, Bold, Grayish like in image)
    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_title.paragraph_format.space_before = Pt(12)
    p_title.paragraph_format.space_after = Pt(24)
    run_t = p_title.add_run("SYNOPSIS")
    run_t.font.name = "Times New Roman"
    run_t.font.size = Pt(16)
    run_t.font.bold = True
    run_t.font.color.rgb = RGBColor(100, 116, 139)
    
    def add_p(text):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(14)
        p.paragraph_format.line_spacing = 1.2
        run = p.add_run(text)
        run.font.name = "Times New Roman"
        run.font.size = Pt(12)
        run.font.color.rgb = RGBColor(0, 0, 0)
        return p

    # Paragraph 1
    add_p(
        "The Stock Market Analysis & ML Prediction project's main goal is to transform unprocessed financial market data into understandable and useful insights by utilizing modern web analytics and data visualization capabilities. To provide a cohesive and thorough perspective of equity metrics, this entails gathering and combining data from several sources, including multi-decade historical price records, transaction volumes, corporate fundamentals, and machine learning directional predictions. The project's main goal is to provide interactive dashboards that make it simple for investors, quantitative analysts, and financial researchers to study and evaluate market data. Numerous visualizations, including dual-axis price and volume series, grouped yearly return bar charts, risk-versus-return scatter plots, confusion matrix heat maps, sector concentration donut charts, and 5-factor spider radar charts, are included in these dashboards; each is designed to answer particular financial queries and investment goals. The project has shown how effectively modern web analytics and machine learning can convert intricate financial time-series data into clear insights, enabling more efficient portfolio risk administration. The creation of interactive dashboards was one of the project's highlights."
    )
    
    # Paragraph 2
    add_p(
        "These extensive dashboards combined many visualizations to present the data in an all-encompassing manner. They made it possible for users to work with the data, apply timeframe filters, adjust dynamic valuation sensitivity sliders, and delve into company particulars across 61 leading equities. The data could be explored more deeply thanks to its real-time interactivity, automated quant scorecards, and multi-stage Discounted Cash Flow (DCF) fair value modeling. It thereby made investment decision-making more informed and objective. The interactive dashboards that have been created will be an essential resource for financial decision-makers, promoting improved capital allocation tactics and enhancing the success of portfolio management as a whole. The study also highlights the significance of data-driven decision-making in financial markets with the goal of improving risk-adjusted returns and mitigating capital drawdowns. This project not only helps with ongoing market research operations but also establishes the foundation for upcoming automated algorithmic and quantitative projects."
    )
    
    # Paragraph 3
    add_p(
        "This interaction promoted better decision-making and demonstrated the platform's ability to strengthen data-driven initiatives and increase the effectiveness of equity analysis and financial risk management as a whole."
    )
    
    doc.save(OUTPUT_PATH)
    print(f"Synopsis document created successfully at: {OUTPUT_PATH}")

if __name__ == "__main__":
    create_synopsis_docx()
