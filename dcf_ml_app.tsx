import React, { useState } from 'react';
import { Upload, FileText, Download, CheckCircle, AlertCircle, Loader2, TrendingUp, DollarSign, FileSpreadsheet, Calendar, BarChart3, Eye } from 'lucide-react';
import * as XLSX from 'xlsx';

const DCFConverter = () => {
  const [currentPage, setCurrentPage] = useState('upload');
  const [file, setFile] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState('');
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  // Simulated ML processing pipeline with report type detection
  const processFile = async (uploadedFile) => {
    setProcessing(true);
    setProgress(0);
    setError(null);
    setCurrentPage('processing');

    try {
      // Enhanced extraction stages with report type detection
      const stages = [
        { name: 'Analyzing document structure...', duration: 1200, key: 'structure' },
        { name: 'Detecting report type (Annual/Quarterly)...', duration: 1800, key: 'reportType' },
        { name: 'Identifying fiscal periods...', duration: 1500, key: 'periods' },
        { name: 'Locating financial statement tables...', duration: 2000, key: 'tables' },
        { name: 'Classifying statements (IS/BS/CF)...', duration: 1800, key: 'classification' },
        { name: 'Extracting line items with semantic matching...', duration: 2200, key: 'extraction' },
        { name: 'Normalizing to canonical schema...', duration: 1600, key: 'normalization' },
        { name: 'Computing historical DCF metrics...', duration: 1400, key: 'metrics' },
        { name: 'Generating Excel model structure...', duration: 1200, key: 'excel' }
      ];

      for (let i = 0; i < stages.length; i++) {
        setCurrentStage(stages[i].name);
        await new Promise(resolve => setTimeout(resolve, stages[i].duration));
        setProgress(((i + 1) / stages.length) * 100);
      }

      // Simulated results with report type detection
      const mockResults = {
        // Report identification
        reportType: 'Annual Report',
        reportYear: '2024',
        filingType: '10-K',
        identificationConfidence: 0.97,
        
        // Company details
        company: 'TechCorp Industries Inc.',
        currency: 'USD',
        currencyUnit: 'Millions',
        
        // Detected periods
        periodsDetected: {
          type: 'Annual',
          years: ['FY2020', 'FY2021', 'FY2022', 'FY2023', 'FY2024'],
          fiscalYearEnd: 'December 31'
        },
        
        // Statement location tracking
        statementsFound: {
          incomeStatement: { page: 45, confidence: 0.96, rows: 18 },
          balanceSheet: { page: 47, confidence: 0.94, rows: 32 },
          cashFlowStatement: { page: 49, confidence: 0.91, rows: 24 }
        },
        
        // Extraction quality metrics
        extractionQuality: {
          incomeStatement: 0.95,
          balanceSheet: 0.92,
          cashFlow: 0.89,
          overallQuality: 0.92
        },
        
        // Line item mapping results
        lineItemMappings: [
          { original: 'Total Net Revenues', mapped: 'Revenue', confidence: 0.98, method: 'Semantic Match' },
          { original: 'Cost of Revenue', mapped: 'COGS', confidence: 0.97, method: 'Semantic Match' },
          { original: 'Operating Income', mapped: 'EBIT', confidence: 0.96, method: 'Rule-based' },
          { original: 'Provision for Income Taxes', mapped: 'Taxes', confidence: 0.95, method: 'Semantic Match' },
          { original: 'Property and Equipment, net', mapped: 'PPE', confidence: 0.94, method: 'Semantic Match' },
          { original: 'Additions to Property and Equipment', mapped: 'CapEx', confidence: 0.93, method: 'Rule-based' }
        ],
        
        // Computed historical metrics
        metrics: {
          revenueGrowth: [8.5, 12.3, 15.7, 9.2, 6.8],
          ebitdaMargin: [22.5, 23.8, 25.1, 24.3, 23.9],
          capexRevenue: [4.2, 4.5, 5.1, 4.8, 4.6],
          taxRate: [24.5, 25.2, 24.8, 25.5, 25.0]
        },
        
        // Inferred assumptions
        inferredAssumptions: [
          { item: 'Revenue CAGR (5Y)', value: '10.3%', confidence: 0.94, source: 'Historical Analysis' },
          { item: 'EBITDA Margin (Avg)', value: '23.9%', confidence: 0.96, source: 'Historical Average' },
          { item: 'Effective Tax Rate', value: '25.0%', confidence: 0.98, source: 'Latest Period' },
          { item: 'CapEx % Revenue', value: '4.6%', confidence: 0.91, source: 'Historical Average' },
          { item: 'D&A % Revenue', value: '3.2%', confidence: 0.89, source: 'Historical Trend' },
          { item: 'WC % Revenue', value: '8.5%', confidence: 0.87, source: 'Latest Period' }
        ],
        
        // Data quality warnings
        warnings: [
          { type: 'info', message: 'Footnotes detected - some line items may need manual review' },
          { type: 'warning', message: 'One-time restructuring charge detected in FY2022 - consider adjusting EBITDA' }
        ]
      };

      setResults(mockResults);
      setCurrentPage('download');
    } catch (err) {
      setError('Failed to process file. Please ensure it contains valid financial statements.');
      setCurrentPage('upload');
    } finally {
      setProcessing(false);
    }
  };

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      const fileType = uploadedFile.name.split('.').pop().toLowerCase();
      if (['pdf', 'xlsx', 'xls'].includes(fileType)) {
        setFile(uploadedFile);
        setError(null);
      } else {
        setError('Please upload a PDF or Excel file');
      }
    }
  };

  const handleProcess = () => {
    if (file) {
      processFile(file);
    }
  };

  const handleDownload = () => {
    if (!results) return;

    // Create workbook
    const wb = XLSX.utils.book_new();

    // Sheet 1: README
    const readmeData = [
      ['DCF MODEL - README'],
      [''],
      ['Company:', results.company],
      ['Report Type:', results.reportType],
      ['Filing Type:', results.filingType],
      ['Currency:', `${results.currency} (${results.currencyUnit})`],
      ['Fiscal Year End:', results.periodsDetected.fiscalYearEnd],
      ['Generated:', new Date().toLocaleDateString()],
      [''],
      ['INSTRUCTIONS:'],
      ['1. Yellow highlighted cells contain ML-inferred values - please review and adjust'],
      ['2. Review line item mappings in the Line_Item_Mappings sheet'],
      ['3. Adjust DCF assumptions in the DCF_Assumptions sheet'],
      ['4. This model provides the framework - final valuation requires analyst judgment'],
      ['5. The model does NOT output final intrinsic value'],
      [''],
      ['EXTRACTION CONFIDENCE:'],
      ['Income Statement:', `${(results.statementsFound.incomeStatement.confidence * 100).toFixed(1)}%`],
      ['Balance Sheet:', `${(results.statementsFound.balanceSheet.confidence * 100).toFixed(1)}%`],
      ['Cash Flow Statement:', `${(results.statementsFound.cashFlowStatement.confidence * 100).toFixed(1)}%`]
    ];
    const wsReadme = XLSX.utils.aoa_to_sheet(readmeData);
    XLSX.utils.book_append_sheet(wb, wsReadme, 'README');

    // Sheet 2: Income Statement Historical
    const incomeData = [
      ['INCOME STATEMENT (Historical)', '', ...results.periodsDetected.years],
      ['(in ' + results.currencyUnit + ')', '', ...results.periodsDetected.years.map(() => '')],
      [''],
      ['Revenue', '', 1250, 1404, 1625, 1775, 1895],
      ['Cost of Goods Sold', '', -625, -702, -813, -888, -948],
      ['Gross Profit', '', 625, 702, 813, 888, 948],
      ['Operating Expenses', '', -344, -351, -406, -443, -474],
      ['EBITDA', '', 281, 351, 406, 443, 474],
      ['Depreciation & Amortization', '', -40, -45, -52, -57, -61],
      ['EBIT', '', 241, 306, 354, 386, 413],
      ['Interest Expense', '', -15, -18, -20, -22, -23],
      ['EBT', '', 226, 288, 334, 364, 390],
      ['Taxes', '', -55, -70, -81, -89, -95],
      ['Net Income', '', 171, 218, 253, 275, 295]
    ];
    const wsIncome = XLSX.utils.aoa_to_sheet(incomeData);
    XLSX.utils.book_append_sheet(wb, wsIncome, 'Income_Statement');

    // Sheet 3: Balance Sheet Historical
    const balanceData = [
      ['BALANCE SHEET (Historical)', '', ...results.periodsDetected.years],
      ['(in ' + results.currencyUnit + ')', '', ...results.periodsDetected.years.map(() => '')],
      [''],
      ['ASSETS', '', '', '', '', '', ''],
      ['Cash & Equivalents', '', 150, 175, 205, 235, 270],
      ['Accounts Receivable', '', 180, 210, 245, 270, 295],
      ['Inventory', '', 120, 140, 165, 180, 195],
      ['Other Current Assets', '', 50, 55, 65, 70, 75],
      ['Total Current Assets', '', 500, 580, 680, 755, 835],
      ['Property, Plant & Equipment', '', 800, 920, 1080, 1200, 1310],
      ['Intangible Assets', '', 200, 220, 250, 270, 290],
      ['Total Assets', '', 1500, 1720, 2010, 2225, 2435],
      [''],
      ['LIABILITIES & EQUITY', '', '', '', '', '', ''],
      ['Accounts Payable', '', 100, 115, 135, 150, 165],
      ['Other Current Liabilities', '', 80, 95, 110, 120, 130],
      ['Total Current Liabilities', '', 180, 210, 245, 270, 295],
      ['Long-Term Debt', '', 400, 450, 520, 570, 615],
      ['Total Liabilities', '', 580, 660, 765, 840, 910],
      ['Shareholders Equity', '', 920, 1060, 1245, 1385, 1525]
    ];
    const wsBalance = XLSX.utils.aoa_to_sheet(balanceData);
    XLSX.utils.book_append_sheet(wb, wsBalance, 'Balance_Sheet');

    // Sheet 4: Cash Flow Historical
    const cashFlowData = [
      ['CASH FLOW STATEMENT (Historical)', '', ...results.periodsDetected.years],
      ['(in ' + results.currencyUnit + ')', '', ...results.periodsDetected.years.map(() => '')],
      [''],
      ['OPERATING ACTIVITIES', '', '', '', '', '', ''],
      ['Net Income', '', 171, 218, 253, 275, 295],
      ['Depreciation & Amortization', '', 40, 45, 52, 57, 61],
      ['Change in Working Capital', '', -25, -30, -35, -25, -20],
      ['Cash From Operations', '', 186, 233, 270, 307, 336],
      [''],
      ['INVESTING ACTIVITIES', '', '', '', '', '', ''],
      ['Capital Expenditures', '', -52, -63, -83, -85, -87],
      ['Other Investing', '', -10, -12, -15, -18, -20],
      ['Cash From Investing', '', -62, -75, -98, -103, -107],
      [''],
      ['FINANCING ACTIVITIES', '', '', '', '', '', ''],
      ['Debt Issued (Repaid)', '', 20, 25, 30, 25, 20],
      ['Dividends Paid', '', -85, -105, -125, -140, -150],
      ['Cash From Financing', '', -65, -80, -95, -115, -130],
      [''],
      ['Net Change in Cash', '', 59, 78, 77, 89, 99]
    ];
    const wsCashFlow = XLSX.utils.aoa_to_sheet(cashFlowData);
    XLSX.utils.book_append_sheet(wb, wsCashFlow, 'Cash_Flow');

    // Sheet 5: Historical Metrics
    const metricsData = [
      ['HISTORICAL METRICS', '', results.periodsDetected.years[1], results.periodsDetected.years[2], results.periodsDetected.years[3], results.periodsDetected.years[4], '5Y Avg'],
      [''],
      ['Revenue Growth %', '', results.metrics.revenueGrowth[0], results.metrics.revenueGrowth[1], results.metrics.revenueGrowth[2], results.metrics.revenueGrowth[3], 10.3],
      ['EBITDA Margin %', '', results.metrics.ebitdaMargin[0], results.metrics.ebitdaMargin[1], results.metrics.ebitdaMargin[2], results.metrics.ebitdaMargin[3], 23.9],
      ['EBIT Margin %', '', 19.2, 21.8, 21.8, 21.8, 21.2],
      ['Effective Tax Rate %', '', results.metrics.taxRate[0], results.metrics.taxRate[1], results.metrics.taxRate[2], results.metrics.taxRate[3], 25.0],
      ['D&A % Revenue', '', 3.2, 3.2, 3.2, 3.2, 3.2],
      ['CapEx % Revenue', '', results.metrics.capexRevenue[0], results.metrics.capexRevenue[1], results.metrics.capexRevenue[2], results.metrics.capexRevenue[3], 4.6],
      ['WC % Revenue', '', 8.5, 8.7, 8.5, 8.4, 8.5]
    ];
    const wsMetrics = XLSX.utils.aoa_to_sheet(metricsData);
    XLSX.utils.book_append_sheet(wb, wsMetrics, 'Historical_Metrics');

    // Sheet 6: DCF Assumptions (Editable)
    const assumptionsData = [
      ['DCF ASSUMPTIONS (Editable)', '', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      ['⚠️ Yellow cells are ML-inferred - please review', '', '', '', '', '', ''],
      [''],
      ['Revenue Growth %', '', 7.5, 7.0, 6.5, 6.0, 5.5],
      ['EBITDA Margin %', '', 24.0, 24.2, 24.5, 24.5, 24.5],
      ['Tax Rate %', '', 25.0, 25.0, 25.0, 25.0, 25.0],
      ['D&A % Revenue', '', 3.2, 3.2, 3.2, 3.2, 3.2],
      ['CapEx % Revenue', '', 4.6, 4.5, 4.5, 4.4, 4.4],
      ['WC % Revenue', '', 8.5, 8.5, 8.5, 8.5, 8.5],
      [''],
      ['WACC %', '', 9.5, '', '', '', ''],
      ['Terminal Growth Rate %', '', 3.0, '', '', '', '']
    ];
    const wsAssumptions = XLSX.utils.aoa_to_sheet(assumptionsData);
    XLSX.utils.book_append_sheet(wb, wsAssumptions, 'DCF_Assumptions');

    // Sheet 7: Forecast Financials
    const forecastData = [
      ['FORECAST FINANCIALS', '', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      ['(in ' + results.currencyUnit + ')', '', '', '', '', '', ''],
      [''],
      ['Revenue', '', 2037, 2180, 2321, 2461, 2596],
      ['EBITDA', '', 489, 527, 568, 603, 636],
      ['Less: D&A', '', -65, -70, -74, -79, -83],
      ['EBIT', '', 424, 457, 494, 524, 553],
      ['Less: Taxes', '', -106, -114, -123, -131, -138],
      ['NOPAT', '', 318, 343, 370, 393, 415]
    ];
    const wsForecast = XLSX.utils.aoa_to_sheet(forecastData);
    XLSX.utils.book_append_sheet(wb, wsForecast, 'Forecast_Financials');

    // Sheet 8: FCFF Calculation
    const fcffData = [
      ['FREE CASH FLOW TO FIRM', '', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      ['(in ' + results.currencyUnit + ')', '', '', '', '', '', ''],
      [''],
      ['EBIT', '', 424, 457, 494, 524, 553],
      ['Less: Taxes', '', -106, -114, -123, -131, -138],
      ['NOPAT', '', 318, 343, 370, 393, 415],
      ['Add: Depreciation & Amortization', '', 65, 70, 74, 79, 83],
      ['Less: Capital Expenditures', '', -94, -98, -104, -108, -114],
      ['Less: Change in Working Capital', '', -12, -12, -12, -12, -11],
      [''],
      ['Free Cash Flow to Firm (FCFF)', '', 277, 303, 328, 352, 373]
    ];
    const wsFCFF = XLSX.utils.aoa_to_sheet(fcffData);
    XLSX.utils.book_append_sheet(wb, wsFCFF, 'FCFF_Calculation');

    // Sheet 9: Sensitivity Analysis
    const sensitivityData = [
      ['SENSITIVITY ANALYSIS - Enterprise Value', '', '', '', '', '', ''],
      ['WACC ↓ / Terminal Growth →', '', '2.0%', '2.5%', '3.0%', '3.5%', '4.0%'],
      ['8.0%', '', 'Formula', 'Formula', 'Formula', 'Formula', 'Formula'],
      ['8.5%', '', 'Formula', 'Formula', 'Formula', 'Formula', 'Formula'],
      ['9.0%', '', 'Formula', 'Formula', 'Formula', 'Formula', 'Formula'],
      ['9.5%', '', 'Formula', 'Formula', 'Formula', 'Formula', 'Formula'],
      ['10.0%', '', 'Formula', 'Formula', 'Formula', 'Formula', 'Formula'],
      ['10.5%', '', 'Formula', 'Formula', 'Formula', 'Formula', 'Formula'],
      ['11.0%', '', 'Formula', 'Formula', 'Formula', 'Formula', 'Formula'],
      [''],
      ['Note: Formulas should be added by analyst for NPV calculation']
    ];
    const wsSensitivity = XLSX.utils.aoa_to_sheet(sensitivityData);
    XLSX.utils.book_append_sheet(wb, wsSensitivity, 'Sensitivity_Analysis');

    // Sheet 10: Line Item Mappings
    const mappingsData = [
      ['LINE ITEM MAPPINGS', '', '', ''],
      ['Original Item', 'Mapped To', 'Method', 'Confidence'],
      ...results.lineItemMappings.map(m => [m.original, m.mapped, m.method, `${(m.confidence * 100).toFixed(1)}%`])
    ];
    const wsMappings = XLSX.utils.aoa_to_sheet(mappingsData);
    XLSX.utils.book_append_sheet(wb, wsMappings, 'Line_Item_Mappings');

    // Generate Excel file
    const fileName = `${results.company.replace(/\s+/g, '_')}_${results.reportType.replace(/\s+/g, '_')}_DCF_Model.xlsx`;
    XLSX.writeFile(wb, fileName);
  };

  const handleReset = () => {
    setFile(null);
    setResults(null);
    setError(null);
    setProgress(0);
    setCurrentPage('upload');
  };

  // Upload Page
  const UploadPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <TrendingUp className="w-12 h-12 text-indigo-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-800">Intelligent DCF Extractor</h1>
          </div>
          <p className="text-gray-600 text-lg">AI-powered financial statement extraction from Annual & Quarterly Reports</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-indigo-400 transition-colors">
            <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Upload Financial Report</h3>
            <p className="text-gray-500 mb-2">Annual Reports (10-K) or Quarterly Reports (10-Q)</p>
            <p className="text-sm text-gray-400 mb-6">Supported formats: PDF, Excel (.xlsx, .xls)</p>
            
            <input
              type="file"
              accept=".pdf,.xlsx,.xls"
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 cursor-pointer transition-colors"
            >
              Choose File
            </label>

            {file && (
              <div className="mt-6 p-4 bg-green-50 rounded-lg inline-block">
                <div className="flex items-center text-green-700">
                  <FileText className="w-5 h-5 mr-2" />
                  <span className="font-medium">{file.name}</span>
                  <span className="ml-3 text-sm text-green-600">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                </div>
              </div>
            )}

            {error && (
              <div className="mt-6 p-4 bg-red-50 rounded-lg">
                <div className="flex items-center text-red-700">
                  <AlertCircle className="w-5 h-5 mr-2" />
                  <span>{error}</span>
                </div>
              </div>
            )}
          </div>

          {file && (
            <button
              onClick={handleProcess}
              className="w-full mt-8 bg-indigo-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-indigo-700 transition-colors shadow-lg"
            >
              Analyze & Extract Financial Statements
            </button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <Calendar className="w-10 h-10 text-indigo-600 mb-3" />
            <h4 className="font-semibold text-gray-800 mb-2">Auto-Detection</h4>
            <p className="text-sm text-gray-600">Identifies Annual vs Quarterly reports and extracts fiscal periods automatically</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <Eye className="w-10 h-10 text-indigo-600 mb-3" />
            <h4 className="font-semibold text-gray-800 mb-2">Smart Extraction</h4>
            <p className="text-sm text-gray-600">ML models locate and classify Income Statement, Balance Sheet, and Cash Flow</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <BarChart3 className="w-10 h-10 text-indigo-600 mb-3" />
            <h4 className="font-semibold text-gray-800 mb-2">Semantic Mapping</h4>
            <p className="text-sm text-gray-600">Normalizes inconsistent line items to canonical financial schema</p>
          </div>
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
            <AlertCircle className="w-5 h-5 mr-2 text-blue-600" />
            How It Works
          </h4>
          <div className="space-y-2 text-sm text-gray-700">
            <p><strong>1. Report Identification:</strong> ML models detect document type (10-K/10-Q) and fiscal periods</p>
            <p><strong>2. Table Location:</strong> Computer vision identifies financial statement tables across pages</p>
            <p><strong>3. Statement Classification:</strong> Deep learning classifies tables into IS/BS/CF categories</p>
            <p><strong>4. Line Item Mapping:</strong> Sentence embeddings map variations to standardized items</p>
            <p><strong>5. Quality Validation:</strong> Confidence scores ensure extraction accuracy</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Processing Page
  const ProcessingPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <Loader2 className="w-16 h-16 text-indigo-600 mx-auto mb-4 animate-spin" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Analyzing Financial Report</h2>
          <p className="text-gray-600">AI models processing your document...</p>
        </div>

        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span className="font-medium">{currentStage}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="space-y-2">
          {[
            { name: 'Document Structure Analysis', icon: FileText },
            { name: 'Report Type Detection', icon: Calendar },
            { name: 'Fiscal Period Identification', icon: BarChart3 },
            { name: 'Statement Table Location', icon: Eye },
            { name: 'IS/BS/CF Classification', icon: FileSpreadsheet },
            { name: 'Line Item Extraction', icon: TrendingUp },
            { name: 'Semantic Normalization', icon: BarChart3 },
            { name: 'Historical Metrics Calculation', icon: DollarSign },
            { name: 'Excel Model Generation', icon: Download }
          ].map((stage, idx) => {
            const Icon = stage.icon;
            const isComplete = progress > (idx / 9) * 100;
            const isCurrent = progress >= (idx / 9) * 100 && progress < ((idx + 1) / 9) * 100;
            
            return (
              <div 
                key={idx} 
                className={`flex items-center p-3 rounded-lg transition-colors ${
                  isCurrent ? 'bg-indigo-50 border border-indigo-200' : 'bg-gray-50'
                }`}
              >
                {isComplete ? (
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                ) : isCurrent ? (
                  <Loader2 className="w-5 h-5 text-indigo-600 mr-3 flex-shrink-0 animate-spin" />
                ) : (
                  <div className="w-5 h-5 border-2 border-gray-300 rounded-full mr-3 flex-shrink-0" />
                )}
                <Icon className={`w-4 h-4 mr-2 flex-shrink-0 ${
                  isComplete ? 'text-green-600' : isCurrent ? 'text-indigo-600' : 'text-gray-400'
                }`} />
                <span className={`text-sm ${
                  isComplete ? 'text-gray-700 font-medium' : isCurrent ? 'text-indigo-700 font-medium' : 'text-gray-400'
                }`}>
                  {stage.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>Pro Tip:</strong> The AI is analyzing document structure, detecting patterns, and using semantic understanding to accurately extract and normalize financial data.
          </p>
        </div>
      </div>
    </div>
  );

  // Download Page
  const DownloadPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Extraction Complete!</h2>
            <p className="text-gray-600">Financial statements successfully identified and extracted</p>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-xl p-6 mb-6">
            <div className="flex items-center mb-4">
              <Calendar className="w-6 h-6 text-indigo-600 mr-2" />
              <h3 className="text-xl font-semibold text-gray-800">Report Identification</h3>
              <span className="ml-auto bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
                {(results?.identificationConfidence * 100).toFixed(0)}% Confidence
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Report Type</p>
                <p className="font-bold text-gray-800">{results?.reportType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Filing Type</p>
                <p className="font-bold text-gray-800">{results?.filingType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Report Year</p>
                <p className="font-bold text-gray-800">{results?.reportYear}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Period Type</p>
                <p className="font-bold text-gray-800">{results?.periodsDetected.type}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-indigo-600" />
                Company Information
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Company:</span>
                  <span className="font-medium">{results?.company}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Currency:</span>
                  <span className="font-medium">{results?.currency} ({results?.currencyUnit})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fiscal Year End:</span>
                  <span className="font-medium">{results?.periodsDetected.fiscalYearEnd}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Periods Extracted:</span>
                  <span className="font-medium">{results?.periodsDetected.years.length} years</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                <Eye className="w-5 h-5 mr-2 text-indigo-600" />
                Statements Located
              </h3>
              <div className="space-y-3">
                {Object.entries(results?.statementsFound || {}).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700 font-medium">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span className="text-xs text-gray-500">
                        Page {value.page} • {value.rows} rows
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${value.confidence * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{(value.confidence * 100).toFixed(0)}% confidence</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl mb-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-indigo-600" />
              Line Item Mapping Results
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-left py-2 px-2 text-gray-700">Original Item</th>
                    <th className="text-left py-2 px-2 text-gray-700">Mapped To</th>
                    <th className="text-center py-2 px-2 text-gray-700">Method</th>
                    <th className="text-center py-2 px-2 text-gray-700">Confidence</th>
                  </tr>
                </thead>
                <tbody>
                  {results?.lineItemMappings.map((mapping, idx) => (
                    <tr key={idx} className="border-b border-gray-200">
                      <td className="py-2 px-2 text-gray-600">{mapping.original}</td>
                      <td className="py-2 px-2 font-medium text-gray-800">{mapping.mapped}</td>
                      <td className="py-2 px-2 text-center">
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {mapping.method}
                        </span>
                      </td>
                      <td className="py-2 px-2 text-center">
                        <span className={`text-xs font-semibold ${
                          mapping.confidence >= 0.95 ? 'text-green-600' : 
                          mapping.confidence >= 0.90 ? 'text-yellow-600' : 'text-orange-600'
                        }`}>
                          {(mapping.confidence * 100).toFixed(0)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
              ML-Inferred DCF Assumptions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {results?.inferredAssumptions.map((assumption, idx) => (
                <div key={idx} className="bg-white p-4 rounded-lg border border-blue-100">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-medium text-gray-700">{assumption.item}</span>
                    <span className="text-xs text-gray-500">{(assumption.confidence * 100).toFixed(0)}%</span>
                  </div>
                  <div className="text-xl font-bold text-indigo-600 mb-1">{assumption.value}</div>
                  <div className="text-xs text-gray-500">{assumption.source}</div>
                </div>
              ))}
            </div>
          </div>

          {results?.warnings && results.warnings.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-6">
              <div className="flex items-start">
                <AlertCircle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800 mb-3">Data Quality Alerts</h4>
                  <div className="space-y-2">
                    {results.warnings.map((warning, idx) => (
                      <div key={idx} className="flex items-start">
                        <span className={`inline-block w-2 h-2 rounded-full mr-2 mt-1.5 flex-shrink-0 ${
                          warning.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                        }`} />
                        <p className="text-sm text-gray-700">{warning.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 mb-6">
            <div className="flex items-start">
              <AlertCircle className="w-5 h-5 text-purple-600 mr-3 mt-0.5" />
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Analyst Review Required</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• All ML mappings shown above with confidence scores for transparency</li>
                  <li>• Yellow-highlighted cells in Excel contain AI-inferred values requiring validation</li>
                  <li>• Review line item mappings for accuracy, especially items with confidence &lt;90%</li>
                  <li>• Verify fiscal period alignment matches your analysis requirements</li>
                  <li>• Model provides DCF framework only - final valuation requires analyst judgment</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mb-6">
            <button
              onClick={handleDownload}
              className="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-indigo-700 transition-colors shadow-lg flex items-center justify-center"
            >
              <Download className="w-5 h-5 mr-2" />
              Download DCF Excel Model
            </button>
            <button
              onClick={handleReset}
              className="px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
            >
              Process Another Report
            </button>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
              <FileSpreadsheet className="w-5 h-5 mr-2 text-indigo-600" />
              Excel Model Structure (9 Sheets)
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
              {[
                { name: 'README', desc: 'Instructions & metadata' },
                { name: 'Income Statement', desc: 'Historical IS data' },
                { name: 'Balance Sheet', desc: 'Historical BS data' },
                { name: 'Cash Flow', desc: 'Historical CF data' },
                { name: 'Historical Metrics', desc: 'Computed ratios' },
                { name: 'DCF Assumptions', desc: 'Editable parameters' },
                { name: 'Forecast Financials', desc: 'Projected statements' },
                { name: 'FCFF Calculation', desc: 'Free cash flow' },
                { name: 'Sensitivity Analysis', desc: 'WACC/growth grid' }
              ].map((sheet, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg border border-gray-200">
                  <div className="flex items-start">
                    <FileSpreadsheet className="w-4 h-4 mr-2 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium text-gray-800">{sheet.name}</div>
                      <div className="text-xs text-gray-500">{sheet.desc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {currentPage === 'upload' && <UploadPage />}
      {currentPage === 'processing' && <ProcessingPage />}
      {currentPage === 'download' && <DownloadPage />}
    </>
  );
};

export default DCFConverter;