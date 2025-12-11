const certificates = [
  {
    id: 'ALF-2024-001',
    recipient: 'Lena Hart',
    issueDate: 'April 12, 2024',
    status: 'Verified',
    organization: 'ALFOX.AI Credentialing Board',
    contribution: 'Edge AI Security Research',
    metadata: [
      'Program: Quantum Safety Fellowship',
      'Cohort: Vanguard 02',
      'Validation Cycle: Q2 2024',
      'Score: 98.4 / 100'
    ]
  },
  {
    id: 'ALF-2024-014',
    recipient: 'Mason Ortega',
    issueDate: 'May 28, 2024',
    status: 'Verified',
    organization: 'ALFOX.AI Advanced Labs',
    contribution: 'Neural Observatory Deployment',
    metadata: [
      'Program: Autonomous Missions',
      'Site: Northern Data Mesh',
      'Validation Cycle: Q3 2024',
      'Score: 96.1 / 100'
    ]
  },
  {
    id: 'ALF-2023-087',
    recipient: 'Priya Kulkarni',
    issueDate: 'November 03, 2023',
    status: 'Expired — Renew Required',
    organization: 'ALFOX.AI Innovation Council',
    contribution: 'Synthetic Data Integrity',
    metadata: [
      'Program: Integrity Signals',
      'Region: APAC',
      'Validation Cycle: Q4 2023',
      'Score: 89.7 / 100'
    ]
  }
];

const searchInput = document.getElementById('searchInput');
const searchForm = document.getElementById('searchForm');
const statusPill = document.getElementById('statusPill');
const metaList = document.getElementById('metaList');
const detailFields = document.querySelectorAll('[data-field]');
const downloadBtn = document.getElementById('downloadCertificate');
const contributionBtn = document.getElementById('viewContribution');
const yearTarget = document.getElementById('year');
let currentCertificate = null;
let debounceTimer;

yearTarget.textContent = new Date().getFullYear();

const placeholderValues = {
  id: '—',
  recipient: '—',
  issueDate: '—',
  status: '—',
  organization: '—',
  contribution: '—'
};

const escapePdfText = (value = '') => value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

const createPdfData = (certificate) => {
  const lines = [
    'ALFOX.AI Certificate of Authenticity',
    `Certificate ID: ${certificate.id}`,
    `Recipient: ${certificate.recipient}`,
    `Issue Date: ${certificate.issueDate}`,
    `Status: ${certificate.status}`,
    `Issuing Org: ${certificate.organization}`,
    `Contribution: ${certificate.contribution}`
  ];

  const contentOps = ['BT', '/F1 20 Tf', '72 760 Td'];
  lines.forEach((line, index) => {
    if (index === 0) {
      contentOps.push(`(${escapePdfText(line)}) Tj`);
      return;
    }
    contentOps.push('0 -28 Td');
    contentOps.push(`(${escapePdfText(line)}) Tj`);
  });
  contentOps.push('ET');

  const stream = contentOps.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];

  objects.forEach((object) => {
    offsets.push(pdf.length);
    pdf += object;
  });

  const xrefStart = pdf.length;
  let xref = `xref\n0 ${objects.length + 1}\n`;
  xref += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i += 1) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  const trailer = `trailer\n<< /Root 1 0 R /Size ${objects.length + 1} >>\nstartxref\n${xrefStart}\n%%EOF`;
  return pdf + xref + trailer;
};

const updateMetaList = (items = []) => {
  metaList.innerHTML = '';
  if (!items.length) {
    const emptyItem = document.createElement('li');
    emptyItem.textContent = 'Awaiting selection.';
    metaList.appendChild(emptyItem);
    return;
  }

  items.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    metaList.appendChild(li);
  });
};

const setStatus = (certificate, queryPresent) => {
  statusPill.classList.remove('valid', 'invalid');

  if (!queryPresent) {
    statusPill.textContent = 'Awaiting search';
    return;
  }

  if (certificate) {
    const isVerified = certificate.status.toLowerCase().includes('verified');
    statusPill.textContent = certificate.status;
    if (isVerified) {
      statusPill.classList.add('valid');
    } else {
      statusPill.classList.add('invalid');
    }
  } else {
    statusPill.textContent = 'No record located';
    statusPill.classList.add('invalid');
  }
};

const renderCertificate = (certificate, queryPresent) => {
  currentCertificate = certificate || null;

  detailFields.forEach((field) => {
    const key = field.dataset.field;
    field.textContent = certificate ? certificate[key] : placeholderValues[key];
  });

  updateMetaList(certificate?.metadata || []);
  setStatus(certificate, queryPresent);
};

const normalize = (value = '') => value.toLowerCase().trim();

const findCertificate = (query) => {
  if (!query) return null;
  const normalizedQuery = normalize(query);
  return (
    certificates.find((certificate) => normalize(certificate.id) === normalizedQuery) ||
    certificates.find((certificate) => normalize(certificate.id).includes(normalizedQuery)) ||
    certificates.find((certificate) => normalize(certificate.recipient).includes(normalizedQuery))
  );
};

const handleSearch = () => {
  const query = searchInput.value;
  const certificate = findCertificate(query);
  renderCertificate(certificate, Boolean(query.trim()));
};

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  handleSearch();
});

searchInput.addEventListener('input', () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(handleSearch, 350);
});

const guardAction = () => {
  if (!currentCertificate) {
    alert('Search for a certificate to enable this action.');
    return false;
  }
  return true;
};

contributionBtn.addEventListener('click', () => {
  if (!guardAction()) return;
  alert(
    `${currentCertificate.recipient} contributed to "${currentCertificate.contribution}" under ${currentCertificate.organization}.`
  );
});

downloadBtn.addEventListener('click', () => {
  if (!guardAction()) return;

  const pdfData = createPdfData(currentCertificate);
  const blob = new Blob([pdfData], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${currentCertificate.id}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

renderCertificate(null, false);
