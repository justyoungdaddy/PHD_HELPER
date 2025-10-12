import { University, Country, PhDModel } from '../types';

export const phdModelsData: PhDModel[] = [
    {
        feature: "Typical Duration (Full-time)",
        canada: "4–6 years",
        uk: "3–4 years",
        australia: "3.5–4 years"
    },
    {
        feature: "Role of Coursework",
        canada: "Central; 1–2 years of required seminars to build broad knowledge base",
        uk: "Minimal to none; focus is on independent research from the start",
        australia: "Minimal to none; some programs may have a first-year component"
    },
    {
        feature: "Key Pre-Thesis Milestone(s)",
        canada: "Comprehensive/Qualifying Examinations to test field knowledge",
        uk: "Upgrade from MPhil to PhD status (progress review)",
        australia: "Confirmation of Candidature (formal review of research plan)"
    },
    {
        feature: "Thesis Examination Method",
        canada: "Final Oral Defense before a committee including an external examiner",
        uk: "Viva Voce: Oral defense before internal and external examiners",
        australia: "Assessment by written reports from 2-3 external examiners; no oral defense"
    },
    {
        feature: "Role of Research Proposal in Application",
        canada: "Secondary; part of a Statement of Purpose to show research direction and fit",
        uk: "Central; a detailed project plan that is the basis for admission",
        australia: "Central; a detailed project plan that is the basis for admission"
    },
    {
        feature: "Supervisor Identification",
        canada: "Typically secured after admission, during first year of study",
        uk: "Typically secured before or during the application process",
        australia: "Typically secured before or during the application process"
    },
    {
        feature: "Typical Funding Structure (for Intl. Students)",
        canada: "Comprehensive packages (TA/RA-ships, fellowships) covering tuition and stipend",
        uk: "Competitive, separate studentships (e.g., AHRC) or university scholarships; often partial",
        australia: "Competitive scholarships (e.g., RTP) bundling tuition waiver and stipend"
    }
];

export const universitiesData: University[] = [
    {
        id: 1,
        name: "University of Oxford",
        country: Country.UK,
        qsRanking2025: "=1",
        keyStrengths: ["All periods of English literature", "Global Anglophone literatures", "Manuscript and book history"],
        applicationNuances: "Requires 1,500-word research proposal and a 4,000-word writing sample.",
        fundingOutlook: "Highly competitive; main sources are Clarendon Fund and Rhodes Scholarships.",
        courseLink: "https://www.ox.ac.uk/admissions/graduate/courses/dphil-english",
        details: {
            programFocus: "Intensely research-focused DPhil program requiring an 80,000–100,000 word thesis. Vast faculty expertise covering all periods of English literature and global Anglophone literatures.",
            admissions: "Requires a Master's degree with high marks (UK distinction, ~3.75/4.0 GPA). Application heavily weighted on a 1,500-word research proposal and a substantial writing sample (4,000 words).",
            funding: "Extremely competitive. The Clarendon Fund offers over 100 full scholarships annually. The Faculty of English offers ~20 doctoral studentships, though most are for UK students."
        }
    },
    {
        id: 2,
        name: "University of Cambridge",
        country: Country.UK,
        qsRanking2025: "=1",
        keyStrengths: ["All periods of English literature", "Critical theory", "Interdisciplinary approaches"],
        applicationNuances: "Requires 800-word proposal and 5,000-7,000 word writing sample; no prior supervisor contact needed.",
        fundingOutlook: "Highly competitive; main sources are Gates Cambridge and Cambridge Trust scholarships.",
        courseLink: "https://www.postgraduate.study.cam.ac.uk/courses/directory/elelpdeng",
        details: {
            programFocus: "World-leading PhD program based on an 80,000-word dissertation. Renowned for diverse theoretical and historical approaches, fostering intellectual pluralism.",
            admissions: "Master's degree with merit or equivalent required. Application requires a shorter 800-word proposal but a longer 5,000-7,000 word writing sample. Supervisor contact not required before applying.",
            funding: "Flagship award is the Gates Cambridge Scholarship (80 full-cost awards annually). The Cambridge Trust also offers numerous scholarships. ~64% of doctoral students receive full funding."
        }
    },
    {
        id: 3,
        name: "University of Edinburgh",
        country: Country.UK,
        qsRanking2025: "7",
        keyStrengths: ["Oldest English department in UK", "Strong in all historical periods", "Scottish literature", "Theory"],
        applicationNuances: "Requires 3,000-word writing sample and a Master's dissertation mark of at least 65%.",
        fundingOutlook: "Competitive; offers various university scholarships, but many are partial.",
        courseLink: "https://www.ed.ac.uk/studying/postgraduate/degrees/index.php?r=site/view&edition=2024&id=1014",
        details: {
            programFocus: "Deep historical strengths and a world-class reputation. Over 90% of research classified as 'world-leading' or 'internationally excellent'. Access to outstanding research collections.",
            admissions: "UK Master's degree (or equivalent) with at least 65% on a dissertation of 10,000+ words. Requires a detailed research proposal and a ~3,000-word writing sample. Applicants advised to identify potential supervisors.",
            funding: "Offers a range of competitive scholarships, including the Canadian Centennial Scholarship Fund. Funding is limited compared to the number of qualified applicants."
        }
    },
    {
        id: 4,
        name: "UCL (University College London)",
        country: Country.UK,
        qsRanking2025: "12",
        keyStrengths: ["All periods of English and American literature", "London-based research", "Manuscript studies"],
        applicationNuances: "MPhil-to-PhD upgrade system; requires two 2,000-word writing samples; mandatory supervisor contact.",
        fundingOutlook: "Limited; students often rely on external/home country funding.",
        courseLink: "https://www.ucl.ac.uk/prospective-students/graduate/research-degrees/english-language-and-literature-mphil-phd",
        details: {
            programFocus: "High-ranking department in London with unparalleled access to archives like the British Library. Specialists in every period of English and American literature.",
            admissions: "Master's degree or equivalent. Students start on an MPhil track and undergo an 'upgrade review' in the second year. Requires a 1,000-1,500 word proposal and two separate ~2,000-word writing samples. Mandatory to contact supervisors beforehand.",
            funding: "International students generally not eligible for UK Research Council funding. Encouraged to seek support from home governments or external bodies."
        }
    },
    {
        id: 5,
        name: "King's College London",
        country: Country.UK,
        qsRanking2025: "16",
        keyStrengths: ["Full chronological range", "Shakespeare, modernism", "Creative writing", "Joint international PhDs"],
        applicationNuances: "MPhil-to-PhD upgrade; requires 5,000-word writing sample and 2,000-3,000 word proposal.",
        fundingOutlook: "Moderate; offers several collaborative international scholarships (e.g., Fulbright).",
        courseLink: "https://www.kcl.ac.uk/study/postgraduate-research/areas/english-research-mphil-phd",
        details: {
            programFocus: "One of the oldest and largest English departments in the UK. Offers innovative joint PhD programs with international partners like Humboldt University and the National University of Singapore.",
            admissions: "High entry requirement: 1st Class honours Bachelor's and a Master's with High Merit (65%+). Uses an MPhil-to-PhD upgrade system. Requires up to 5,000-word writing sample and 2,000-3,000 word proposal. Supervisor contact strongly advised.",
            funding: "Administers a range of funding schemes for international students, including collaborations with sponsors like the Fulbright Commission."
        }
    },
     {
        id: 11,
        name: "University of Toronto",
        country: Country.Canada,
        qsRanking2025: "10",
        keyStrengths: ["Literary Theory & Criticism", "Canadian Literature", "Broad historical coverage"],
        applicationNuances: "Emphasis on Statement of Purpose to show intellectual promise and fit with the program's coursework-intensive structure.",
        fundingOutlook: "Comprehensive 5-year funding package including tuition waiver and stipend from fellowships and TA/RA-ships.",
        courseLink: "https://www.english.utoronto.ca/graduate/programs/phd-program",
        details: {
            programFocus: "A leading example of the North American model, this program is a 5-6 year apprenticeship. The first two years are focused on foundational coursework and comprehensive exams before dissertation work begins.",
            admissions: "Requires a Master's degree in English or a related field. The application is 'potential-forward', meaning the committee evaluates the applicant's overall intellectual promise via their Statement of Purpose and writing sample, not a pre-defined project.",
            funding: "All admitted PhD students receive a full funding package, which is standard for top Canadian programs. This combines fellowships with guaranteed teaching and research assistantship positions."
        }
    },
    {
        id: 12,
        name: "University of British Columbia",
        country: Country.Canada,
        qsRanking2025: "22",
        keyStrengths: ["Postcolonial & World Literature", "Indigenous Studies", "Media Studies"],
        applicationNuances: "Statement of Purpose should identify potential areas of research and align with faculty strengths. Supervisor secured after admission.",
        fundingOutlook: "Guaranteed multi-year funding package for all admitted students, covering tuition and living expenses.",
        courseLink: "https://english.ubc.ca/graduate/phd-program/",
        details: {
            programFocus: "Structured as a multi-year program with an initial 1-2 years of intensive coursework, followed by qualifying exams and a dissertation. Strong interdisciplinary ethos.",
            admissions: "A Master's degree is a prerequisite. The application focuses on demonstrating a strong academic record, analytical skills in the writing sample, and a clear intellectual trajectory in the Statement of Purpose.",
            funding: "UBC guarantees financial support for its PhD students for at least four years, with opportunities for teaching and research assistantships forming a core part of the funding and professional training."
        }
    },
    {
        id: 13,
        name: "McGill University",
        country: Country.Canada,
        qsRanking2025: "25",
        keyStrengths: ["18th & 19th Century Literature", "Cultural Studies", "Critical Theory"],
        applicationNuances: "Application evaluated on overall academic strength and potential for success in a structured, coursework-heavy environment.",
        fundingOutlook: "Competitive funding packages offered, combining internal fellowships, TA-ships, and RA-ships.",
        courseLink: "https://www.mcgill.ca/english/graduate/programs/phd-program",
        details: {
            programFocus: "Following the North American model, McGill's program provides broad scholarly training through seminars and exams before the dissertation phase. This approach is designed to build a strong foundation for both research and teaching.",
            admissions: "An MA is required for admission. The application package is designed to showcase the applicant's promise as a future academic, with the specific research topic being developed after admission in consultation with a supervisor.",
            funding: "Admitted students are offered multi-year funding packages that provide a living stipend and cover tuition fees, ensuring students can focus on their studies and training."
        }
    },
    {
        id: 6,
        name: "University of York",
        country: Country.UK,
        qsRanking2025: "Top 100",
        keyStrengths: ["Interdisciplinary centres (Medieval, Modern, etc.)", "Creative writing", "Distance learning"],
        applicationNuances: "Emphasis on 'fit' with research schools; proposal must engage with scholarly landscape.",
        fundingOutlook: "Competitive; university and departmental funding opportunities available.",
        courseLink: "https://www.york.ac.uk/study/postgraduate-research/courses/phd-english/",
        details: {
            programFocus: "Top-ten UK research department with a vibrant graduate community and interdisciplinary approach. Organized into four major 'Research Schools'. Offers PhD in English and PhD in English with Creative Writing (both available via distance learning).",
            admissions: "Applicants must consult staff research interests and identify potential supervisors. Proposal is assessed on ability to engage with current scholarship and 'fit' with the department.",
            funding: "Department provides information on research degree funding; applicants are encouraged to explore options via the university's funding portals."
        }
    },
    {
        id: 7,
        name: "University of Melbourne",
        country: Country.Australia,
        qsRanking2025: "21",
        keyStrengths: ["Broad strengths across humanities and social sciences", "#1 in Australia for literature"],
        applicationNuances: "August 15 deadline for international scholarship.",
        fundingOutlook: "Full fee remission + ~$38,500 AUD stipend + relocation grant.",
        courseLink: "https://study.unimelb.edu.au/find/courses/graduate/doctor-of-philosophy-arts/",
        details: {
            programFocus: "Australia's highest-ranked university for English. Flagship research degree requires a thesis of 80,000–100,000 words. Supports a wide range of disciplinary and interdisciplinary research.",
            admissions: "Four-year Bachelor's with Honours or a Master's degree. Rigorous process requires prior written support of a supervisor. Must submit a 2,500-word research proposal and a 5,000-word writing sample.",
            funding: "Generous opportunities. Applicants automatically considered for Melbourne Research Scholarship (MRS) and RTP Scholarship, providing full tuition waiver, a living allowance of ~$38,500 AUD, and a relocation grant."
        }
    },
    {
        id: 8,
        name: "Australian National University (ANU)",
        country: Country.Australia,
        qsRanking2025: "37",
        keyStrengths: ["Culture, History, and Language in Australia, Asia, and the Pacific"],
        applicationNuances: "August 31 (Main Round) deadline for international scholarship.",
        fundingOutlook: "Full fee scholarship + ~$38,154 AUD stipend.",
        courseLink: "https://programsandcourses.anu.edu.au/program/9050XPHD",
        details: {
            programFocus: "World-leading research institution. The School of Culture, History & Language (CHL) has expertise across Australian, Asian, and Pacific literature and culture.",
            admissions: "Bachelor's degree with upper second-class honours (H2A) or equivalent. Mandatory pre-application stage where students must secure supervisor support before formal application. Requires a 2-5 page research proposal.",
            funding: "Central scholarship rounds consider applicants for University Research Scholarship (URS) and RTP Scholarship, providing a stipend of ~$38,154 AUD and a tuition fee scholarship for international students."
        }
    },
    {
        id: 9,
        name: "University of Sydney",
        country: Country.Australia,
        qsRanking2025: "27",
        keyStrengths: ["All areas of English literature", "Strong interdisciplinary links"],
        applicationNuances: "Varies by round; check university site for RTP deadlines.",
        fundingOutlook: "Full fee scholarship + stipend (RTP rate).",
        courseLink: "https://www.sydney.edu.au/courses/courses/pr/doctor-of-philosophy-arts-and-social-sciences.html",
        details: {
            programFocus: "One of Australia's oldest universities with a wide range of research opportunities and one of the country's largest research scholarship schemes.",
            admissions: "Bachelor's with first or upper second-class honours, or a Master's with a substantial research component. Requires development of a research proposal up to 2,000 words and secured agreement of a supervisor.",
            funding: "Offers RTP scholarships and other awards. International students can apply for a competitive package including a living stipend and tuition fee scholarship, with deadlines separated into rounds."
        }
    },
    {
        id: 10,
        name: "University of Queensland (UQ)",
        country: Country.Australia,
        qsRanking2025: "51-100",
        keyStrengths: ["Creative Writing PhD", "Australian literature", "Postcolonial studies"],
        applicationNuances: "May 18 (for following year) deadline.",
        fundingOutlook: "Full fee offset + ~$36,400 AUD stipend + health cover.",
        courseLink: "https://study.uq.edu.au/study-options/programs/doctor-philosophy-7501",
        details: {
            programFocus: "Strong research profile with a notable PhD in Creative Writing. Encourages interdisciplinary work in a supportive environment.",
            admissions: "Master of Philosophy or a Bachelor's with honours class IIA or equivalent. Requires finding a supervisor and submitting an Expression of Interest (EOI) with a proposal, CV, and writing sample.",
            funding: "Primary opportunities are the UQ Graduate School Scholarships (UQGSS), including RTP scholarships. These provide a living stipend of ~$36,400 AUD, a full tuition fee offset, and health cover for international students."
        }
    }
];

export const applicationGuideContent = {
    title: "Crafting Your Application: Tailoring Materials for Different Systems",
    sections: [
        {
            title: "The Research Proposal (UK & Australia)",
            content: "The single most important document. It's a detailed, persuasive pitch for a specific, viable, and original research project (typically 800-3,000 words). It must establish a clear research question, situate the project in existing scholarship, outline your methodology, and demonstrate feasibility within the 3-4 year timeframe.",
        },
        {
            title: "The Research Proposal (Canada)",
            content: "Typically part of a broader 'Statement of Purpose' and is more exploratory. Its goal is to demonstrate your intellectual trajectory and capacity for research, rather than locking you into a specific project. It should outline potential research areas that align with several faculty members' expertise.",
        },
        {
            title: "The Writing Sample (UK & Australia)",
            content: "Serves as proof of your advanced research and writing skills to execute the proposed project. It's highly advantageous to submit a sample (e.g., a Master's thesis chapter) closely related to your topic. Length is often substantial, from 5,000 to 7,000 words.",
        },
        {
            title: "The Writing Sample (Canada)",
            content: "A demonstration of your general analytical and argumentative abilities. It's more important to choose the piece that best showcases your capacity for close reading and critical thinking, regardless of topic. Length is typically shorter, around 15-25 pages.",
        },
        {
            title: "The Statement of Purpose (Canada)",
            content: "The cornerstone of the application. It's a narrative that must weave together your academic background, research interests, and professional goals into a compelling story that answers: 'Why this program? Why these professors? Why now?'",
        },
        {
            title: "The Personal Statement (UK & Australia)",
            content: "A supporting document that frames the research proposal. Its role is to articulate your motivation, explain how your background has prepared you for the project, and reiterate your suitability. It is secondary to the research proposal itself.",
        },
    ],
    supervisorSearch: {
        title: "The Supervisor Search: A Proactive, Global Approach",
        content: "Engaging with potential supervisors is non-negotiable for UK and Australian applications and highly recommended for Canadian programs. For UK/AU, you must initiate contact months before the deadline. Your initial email should be professional and strategic, including a clear subject line, a concise introduction, a statement of alignment with their work, a brief project summary (200-300 words), a clear 'ask' about supervision, and your CV/draft proposal as attachments."
    },
    funding: {
        title: "Financial Planning: A Realistic Assessment",
        points: [
            {
                country: "Canada",
                description: "'Fully funded' typically means a comprehensive package covering full tuition and a living stipend via fellowships, TAs, and RAs. These packages are standard for admitted PhD students."
            },
            {
                country: "UK",
                description: "'Fully funded' is not guaranteed with admission. It must be secured through separate, highly competitive studentships (e.g., AHRC, Clarendon, Gates Cambridge). Many offers are made without funding."
            },
            {
                country: "Australia",
                description: "'Fully funded' generally refers to a scholarship package (often an RTP) providing a full tuition fee waiver and a living stipend. The system is competitive but more centralized than in the UK."
            }
        ]
    }
};