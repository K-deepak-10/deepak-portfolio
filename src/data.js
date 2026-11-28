const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
export const profile = {
  name: 'Deepak Karthik',
  headline: 'Python Developer | AI & Machine Learning Enthusiast',
  location: 'Tamil Nadu, India',
  education: 'MCA · SASTRA Deemed University',
  graduation: 'Class of 2027',
  email: '', // Add your professional email before publishing.
  linkedin: 'https://www.linkedin.com/in/deepak-karthik-382bb72a2/',
  github: 'https://github.com/K-deepak-10',
  resume: asset('assets/Deepak_Karthik_Resume.pdf'),
}

export const skills = [
  { title: 'Programming', items: ['Python', 'SQL', 'R', 'JavaScript'] },
  { title: 'Web development', items: ['Django', 'HTML', 'CSS', 'Bootstrap', 'REST API fundamentals'] },
  { title: 'Data & machine learning', items: ['Pandas', 'NumPy', 'Scikit-learn', 'Statistics'] },
  { title: 'AI & analytics', items: ['NLP', 'RAG concepts', 'Power BI', 'Excel', 'Streamlit', 'Plotly'] },
  { title: 'Tools & databases', items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'MongoDB'] },
]

export const experience = [
  {
    company: 'NIT Trichy', role: 'Chatbot Developer / Research Intern', date: 'June – July 2024',
    description: 'Worked on a legal-assistance chatbot focused on Indian legislative reforms, exploring NLP, large language models and retrieval-augmented generation.',
    points: ['Worked with Llama-2 and Mistral model approaches.', 'Worked on legal document processing and context-aware question answering.', 'Presented research findings at ADCOM 2024 at IIIT Bangalore.'],
  },
  {
    company: 'T4TEQ Software Solutions', role: 'Python Full-Stack Developer Intern', date: 'October – December 2024',
    description: 'Contributed to an e-commerce application using Python, Django and MongoDB with a web frontend.',
    points: ['Worked on authentication and role-based access.', 'Contributed to product management and order-tracking workflows.', 'Used HTML, CSS, JavaScript and Bootstrap for frontend work.'],
  },
  {
    company: 'T4TEQ Software Solutions', role: 'Data Analyst Intern', date: 'June – August 2024',
    description: 'Worked with data analysis and visualization tools and developed a Power BI dashboard.',
    points: ['Used Python, SQL, R, Excel and Power BI.', 'Worked on time-series and revenue-related analysis.', 'Created visual reporting for company and country-level revenue insights.'],
  },
]

export const projects = [
  {
    number: '01', title: 'Crop Yield Prediction Using Machine Learning',
    category: 'Machine Learning · Deployed application',
    description: 'An interactive Streamlit studio for exploring agricultural data, comparing regression models and experimenting with crop-yield predictions.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit', 'Plotly'],
    github: 'https://github.com/K-deepak-10/crop-yield-prediction-ml',
    demo: 'https://crop-yield-prediction-ml-3nfatgnmneswocbkzsqind.streamlit.app/',
    // Project 1
    image: asset('images/crop-yield-preview.png'),
    details: ['Dataset exploration and filtering', 'Linear Regression, KNN and Gradient Boosting comparison', 'Optional GridSearchCV tuning and model evaluation', 'Actual-versus-predicted plots and residual analysis'],
    note: 'The project uses a random train-test split. Present results as evaluation on the selected dataset, not as guaranteed future-year forecasting.',
  },
  {
    number: '02', title: 'AI-Powered Legal Chatbot',
    category: 'AI · NLP · Research',
    description: 'A research-oriented legal chatbot exploring question answering over Indian legislative reform material.',
    stack: ['Python', 'NLP', 'Llama-2', 'Mistral', 'RAG'],
    github: 'https://github.com/K-deepak-10/ChatBot',
    demo: '',
    // Project 2 — no chatbot screenshot supplied
    image: '',
    details: ['Legal-document and legislative reform context', 'Exploration of retrieval-augmented generation', 'Context-aware question-answering workflow'],
    note: 'Research work associated with the NIT Trichy internship and ADCOM 2024 presentation.',
  },
  {
    number: '03', title: 'E-commerce Full-Stack Application',
    category: 'Full-Stack Development · Internship',
    description: 'An e-commerce application developed during the Python Full-Stack internship, involving backend workflows and a web frontend.',
    stack: ['Python', 'Django', 'MongoDB', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    github: '',
    demo: '',
    // Project 3
    image: asset('images/ecommerce.png'),
    details: ['Authentication and role-based access', 'Product management', 'Buyer/seller interaction and order tracking'],
    note: 'Internship project. Add screenshots or a public repository only if permitted by the organization.',
  },
  {
    number: '04', title: 'Power BI Data Analytics Dashboard',
    category: 'Data Analytics · Internship',
    description: 'A dashboard-focused analytics project involving revenue analysis and time-series visualization.',
    stack: ['Power BI', 'Excel', 'SQL', 'Python', 'R'],
    github: '',
    demo: '',
    // Project 4
    image: asset('images/powerbi.png'),
    details: ['Time-series analysis', 'Revenue-generating company analysis', 'Country-level revenue visualization'],
    note: 'Add dashboard screenshots only if they do not expose confidential company data.',
  },
]

export const education = [
  { degree: 'Master of Computer Applications (MCA)', institution: 'SASTRA Deemed University, Thanjavur', date: 'July 2025 – June 2027', result: 'CGPA: 8.17 / 10 · Expected graduation: 2027' },
  { degree: 'Bachelor of Computer Applications (BCA)', institution: 'Jamal Mohamed College, Tiruchirappalli', date: 'June 2022 – April 2025', result: 'CGPA: 8.6 / 10' },
]

export const certifications = [
  { name: 'Python Programming', status: 'Certificate listed in profile — add verified issuer/date' },
  { name: 'Programming in R', status: 'Certificate listed in profile — add verified issuer/date' },
  { name: 'Data Visualization using Microsoft Power BI', status: 'Certificate listed in profile — add verified issuer/date' },
  { name: 'Data Analytics and Statistics in Advanced Excel', status: 'Certificate listed in profile — add verified issuer/date' },
  { name: 'Be10x AI', status: 'Previously reported completed — add certificate evidence' },
  { name: 'TCS Young Professional Career Program', status: 'Previously reported completed — add certificate evidence' },
  { name: 'SurveyMonkey', status: 'Previously reported completed — add certificate evidence' },
]
