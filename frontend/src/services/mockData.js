// Shared mock dataset of 25 realistic transaction records for the Online Payment Fraud Detection System

export const mockTransactions = [
  { id: 'TX-100281', type: 'TRANSFER', amount: 845000, score: 96.8, status: 'BLOCKED', date: '2026-05-26 20:10:02', origBal: 850000, destBal: 0 },
  { id: 'TX-100282', type: 'TRANSFER', amount: 450000, score: 92.0, status: 'BLOCKED', date: '2026-05-26 19:45:12', origBal: 500000, destBal: 0 },
  { id: 'TX-100283', type: 'CASH_OUT', amount: 1245000, score: 88.5, status: 'QUARANTINED', date: '2026-05-26 19:12:44', origBal: 1300000, destBal: 1245000 },
  { id: 'TX-100284', type: 'PAYMENT', amount: 85000, score: 25.4, status: 'CLEARED', date: '2026-05-26 18:40:02', origBal: 90000, destBal: 85000 },
  { id: 'TX-100285', type: 'TRANSFER', amount: 230000, score: 95.0, status: 'BLOCKED', date: '2026-05-26 18:15:55', origBal: 230000, destBal: 0 },
  { id: 'TX-100286', type: 'CASH_OUT', amount: 92000, score: 18.2, status: 'CLEARED', date: '2026-05-26 17:30:19', origBal: 120000, destBal: 212000 },
  { id: 'TX-100287', type: 'DEBIT', amount: 15000, score: 12.1, status: 'CLEARED', date: '2026-05-26 17:05:42', origBal: 45000, destBal: 60000 },
  { id: 'TX-100288', type: 'PAYMENT', amount: 250000, score: 94.2, status: 'BLOCKED', date: '2026-05-26 16:44:05', origBal: 250000, destBal: 0 },
  { id: 'TX-100289', type: 'TRANSFER', amount: 750000, score: 87.1, status: 'QUARANTINED', date: '2026-05-26 15:20:11', origBal: 800000, destBal: 50000 },
  { id: 'TX-100290', type: 'PAYMENT', amount: 4500, score: 8.5, status: 'CLEARED', date: '2026-05-26 14:15:32', origBal: 12000, destBal: 16500 },
  { id: 'TX-100291', type: 'TRANSFER', amount: 1450000, score: 98.4, status: 'BLOCKED', date: '2026-05-26 13:02:11', origBal: 1500000, destBal: 0 },
  { id: 'TX-100292', type: 'CASH_OUT', amount: 620000, score: 91.5, status: 'BLOCKED', date: '2026-05-26 12:45:00', origBal: 620000, destBal: 0 },
  { id: 'TX-100293', type: 'DEBIT', amount: 5000, score: 5.4, status: 'CLEARED', date: '2026-05-26 11:22:15', origBal: 18000, destBal: 23000 },
  { id: 'TX-100294', type: 'PAYMENT', amount: 142000, score: 45.2, status: 'CLEARED', date: '2026-05-26 10:10:05', origBal: 320000, destBal: 462000 },
  { id: 'TX-100295', type: 'TRANSFER', amount: 890000, score: 93.6, status: 'BLOCKED', date: '2026-05-26 09:35:42', origBal: 900000, destBal: 10000 },
  { id: 'TX-100296', type: 'CASH_OUT', amount: 75000, score: 28.5, status: 'CLEARED', date: '2026-05-26 08:50:12', origBal: 150000, destBal: 225000 },
  { id: 'TX-100297', type: 'PAYMENT', amount: 12000, score: 14.1, status: 'CLEARED', date: '2026-05-26 08:15:02', origBal: 18000, destBal: 30000 },
  { id: 'TX-100298', type: 'DEBIT', amount: 28000, score: 9.4, status: 'CLEARED', date: '2026-05-26 07:44:19', origBal: 60000, destBal: 88000 },
  { id: 'TX-100299', type: 'TRANSFER', amount: 1890000, score: 97.5, status: 'BLOCKED', date: '2026-05-26 06:12:55', origBal: 1900000, destBal: 10000 },
  { id: 'TX-100300', type: 'CASH_OUT', amount: 54000, score: 15.6, status: 'CLEARED', date: '2026-05-26 05:30:10', origBal: 80000, destBal: 134000 },
  { id: 'TX-100301', type: 'PAYMENT', amount: 9500, score: 6.2, status: 'CLEARED', date: '2026-05-26 04:15:19', origBal: 12500, destBal: 22000 },
  { id: 'TX-100302', type: 'TRANSFER', amount: 3500000, score: 99.2, status: 'BLOCKED', date: '2026-05-26 03:02:10', origBal: 3500000, destBal: 0 },
  { id: 'TX-100303', type: 'CASH_OUT', amount: 980000, score: 90.4, status: 'BLOCKED', date: '2026-05-26 02:40:00', origBal: 1000000, destBal: 20000 },
  { id: 'TX-100304', type: 'DEBIT', amount: 18000, score: 8.7, status: 'CLEARED', date: '2026-05-26 01:15:33', origBal: 50000, destBal: 68000 },
  { id: 'TX-100305', type: 'PAYMENT', amount: 35000, score: 11.2, status: 'CLEARED', date: '2026-05-26 00:20:45', origBal: 45000, destBal: 80000 }
];

// Reusable CSV Download script
export const downloadCSV = (data, filename = 'fraud_transactions_report.csv') => {
  const headers = ['Transaction ID', 'Type', 'Amount (INR)', 'Risk Score (%)', 'Status', 'Date', 'Origin Balance Before', 'Dest Balance Before'];
  const csvRows = [
    headers.join(','),
    ...data.map(row => [
      row.id,
      row.type,
      row.amount,
      row.score,
      row.status,
      row.date,
      row.origBal,
      row.destBal
    ].join(','))
  ];
  
  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Reusable Formatted PDF Text Summary Download script
export const downloadPDFReport = (data, reportName = 'Online_Payment_Fraud_Detection_Report') => {
  const dateStr = new Date().toISOString().slice(0, 19).replace('T', ' ');
  const totalTxs = 6362620;
  const fraudTxs = 8213;
  const fraudRate = ((fraudTxs / totalTxs) * 100).toFixed(4);

  const blockedCount = data.filter(t => t.status === 'BLOCKED').length;
  const quarantinedCount = data.filter(t => t.status === 'QUARANTINED').length;
  const clearedCount = data.filter(t => t.status === 'CLEARED').length;
  
  let reportText = `========================================================================
             ONLINE PAYMENT FRAUD DETECTION SYSTEM
========================================================================
CONFIDENTIAL REPORT SUMMARY
Report Name: ${reportName.replace(/_/g, ' ')}
Generated At: ${dateStr}
Security Class: Enterprise Analytics Audit

------------------------------------------------------------------------
1. EXECUTIVE METRICS SYSTEM OVERVIEW
------------------------------------------------------------------------
* Total System Transactions   : ${totalTxs.toLocaleString('en-IN')}
* Fraud Incidents Flagged      : ${fraudTxs.toLocaleString('en-IN')}
* In-flow Fraud Rate          : ${fraudRate}%
* Active Model Architecture   : Random Forest Ensemble Classifier
* Model Training Accuracy     : 99.97%
* Model Testing Accuracy      : 99.95%
* Fraud Recall Ratio          : 80.00%
* Fraud Precision Ratio       : 98.00%
* Model F1 Score              : 88.00%

------------------------------------------------------------------------
2. SYSTEM STATISTICAL EVALUATION (SAMPLE DIRECTORY LOG)
------------------------------------------------------------------------
Total Records Inspected : ${data.length}
- Blocked (Fraud)       : ${blockedCount}
- Quarantined (Review): ${quarantinedCount}
- Cleared (Authentic) : ${clearedCount}

------------------------------------------------------------------------
3. DETAILED ANOMALY LOGGING DIRECTORY (SAMPLE LIST)
------------------------------------------------------------------------
`;

  data.forEach((t, i) => {
    reportText += `[${i + 1}] ID: ${t.id} | TYPE: ${t.type.padEnd(8)} | AMOUNT: ₹${t.amount.toLocaleString('en-IN').padEnd(10)} | RISK: ${t.score.toFixed(1)}% | STATUS: ${t.status.padEnd(12)} | DATE: ${t.date}\n`;
  });

  reportText += `
------------------------------------------------------------------------
4. CORE DECISION PARAMETER ATTRIBUTES IMPORTANCE
------------------------------------------------------------------------
- Amount Volume Factor     : 35% Weight
- Origin Balance Delta     : 28% Weight
- Account Age delta        : 15% Weight
- Transaction Channel type : 10% Weight

------------------------------------------------------------------------
END OF SYSTEM GENERATED AUDIT SUMMARY
Online Payment Fraud Detection System Platforms Inc. All Rights Reserved.
========================================================================`;

  const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${reportName}.txt`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
