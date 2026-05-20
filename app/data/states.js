// data/states.js

export const websiteData = {
  // Hero Section Stats
  Stats: [
    { value: "100k+", label: "Students Trained" },
    { value: "3", label: "States Covered" },
    { value: "76%", label: "Pass Rate" },
    { value: "10+", label: "Years Experience" },
  ],

  // State-Approved Training Cards
  stateCourses: [
    {
      id: 1,
      code: "OR",
      name: "Oregon",
      description:
        "Our specialized training program in Oregon is designed to help you master local regulations and fast-track your license.",
      hours: "150",
      salary: "$78,000",
      link: "/states/oregon",
    },
    {
      id: 2,
      code: "TX",
      name: "Texas",
      description:
        "Embark on a rewarding career in real estate by choosing Train Agents for your Texas TREC-approved education.",
      hours: "180",
      salary: "$95,000",
      link: "/states/texas",
    },
    {
      id: 3,
      code: "WA",
      name: "Washington",
      description:
        "Start your new career in Washington with Train Agents, the top-rated provider for Clock Hour requirements.",
      hours: "90",
      salary: "$87,000",
      link: "/states/washington",
    },
  ],

  benefits: [
    {
      id: 1,
      title: "100% Online Learning",
      description: "Study at your own pace, anywhere, anytime.",
      icon: "bi-book",
    },
    {
      id: 2,
      title: "Live Instructor Support",
      description: "Get Immediate Answer from Licensed instructure.",
      icon: "bi-people",
    },
    {
      id: 3,
      title: "Pass Guarantee",
      description: "Comprehensive exam prep with practice questions.",
      icon: "bi-shield-check",
    },
    {
      id: 4,
      title: "State Approved",
      description: "All courses approved by state commissions.",
      icon: "bi-award",
    },
  ],

  resources: [
    {
      id: 1,
      category: "Getting Started",
      readTime: "12 min",
      title: "How to Get Your Real Estate License: The Complete 2026 Guide",
      excerpt:
        "Everything you need to know about becoming a licensed real estate agent in 2026. From requirements to exam...",
      image: "/images/resourceimg-1.jpeg",
      link: "#",
    },
    {
      id: 2,
      category: "Exam Prep",
      readTime: "10 min",
      title: "15 Proven Tips to Pass Your Real Estate Exam on the First Try",
      excerpt:
        "Don't let exam anxiety hold you back. These tested strategies will help you pass your real estate licensing...",
      image: "/images/resourceimg-2.jpeg",
      link: "#",
    },
    {
      id: 3,
      category: "Career",
      readTime: "10 min",
      title: "How to Choose the Right Real Estate Brokerage for Your Career",
      excerpt:
        "Your choice of brokerage can make or break your first year. Learn what to look for and questions to ask befor...",
      image: "/images/resourceimg-3.jpeg",
      link: "#",
    },
  ],

  testimonials: [
    {
      text: "The flexibility of the online platform allowed me to finish my hours while working full-time. The curriculum is top-notch.",
      name: "Michael Chen",
      role: "Broker, Austin",
      avatar: "https://i.pravatar.cc/100?img=12",
    },

    {
      text: "Clear, concise, and state-approved. I felt fully prepared for the exam. Best investment for my career transition!",
      name: "Jessica Ramos",
      role: "Agent, Portland",
      avatar: "https://i.pravatar.cc/100?img=32",
    },

    {
      text: "The best pre-license training out there. The practice exams were exactly like the real thing!",
      name: "David Smith",
      role: "Agent, Dallas",
      avatar: "https://i.pravatar.cc/100?img=15",
    },

    {
      text: "Fantastic instructors and an incredibly smooth learning experience from start to finish.",
      name: "Sarah Johnson",
      role: "Realtor, Miami",
      avatar: "https://i.pravatar.cc/100?img=45",
    },
  ],

  faqs: [
    {
      question: "How long do I have to complete my course?",
      answer:
        "Most states allow up to 6-12 months to complete your pre-licensing education. Check your specific state requirements for exact deadlines.",
    },
    {
      question: "Are the courses approved by the state?",
      answer:
        "Yes, all our courses are fully approved by the respective state real estate commissions and regulatory bodies.",
    },
    {
      question: "What is the pass rate for students?",
      answer:
        "Our students enjoy a significantly higher pass rate than the industry average, with over 76% of students passing on their first attempt.",
    },
    {
      question: "Can I access the courses on my mobile device?",
      answer:
        "Absolutely. Our platform is fully responsive and optimized for smartphones, tablets, and desktops.",
    },
  ],

  // --------------------------------------------------------------

  contentData: {
    // ── Get Your License ──────────────────────────────────
    license: {
      packages: [
        {
          id: 111,
          name: "Texas SILVER 180 Hour Fast Track License Package",
          description:
            "Includes all courses required by the state, including: Legal Update I, Legal Update II, Mandatory Contracts, and Fundamentals of Investing.",
          price: "429",
          hours: 180,
          featured: false,
          badge: null,
          badgeClass: "",
          promotext: "Use code TEXAS for 10% off",
          badgePosition: "",
          link: "/courses/texas-silver",
          aboutText:
            "The Texas Silver 180-Hour package is engineered specifically for individuals demanding a direct path to satisfying their primary TREC core education rules without fluff. Access your online portal on any smart device, learn dynamically at midnight or early morning, and complete your requirements fully prepared for your future milestones.",
          whatsIncluded: [
            "100% Online & Mobile Friendly Course Layout",
            "Self-Paced Progression Interface Flow",
            "Official Certified TREC Course Material",
            "Direct Email Support Line with Licensed Instructors",
            "All Six Mandatory State Core License Modules",
            "Full 12-Month Access Window Allotment Plan",
          ],
          coursesIncluded: [
            {
              id: 11,
              title: "Principles of Real Estate I (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 12,
              title: "Principles of Real Estate II (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 13,
              title: "Law of Agency (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 14,
              title: "Law of Contracts (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 15,
              title: "Promulgated Contract Forms (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 16,
              title: "Real Estate Finance (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 112,
          name: "Texas GOLD 180 Hour Fast Track License Package",
          description:
            "Everything in silver plus advanced exam prep, practice exams, and additional study materials to help you pass the state exam on the first try.",
          price: "569",
          hours: 180,
          featured: true,
          badge: "Most Popular",
          badgeClass: "bg-primary",
          badgePosition: "center",
          promotext: "Use code TEXAS for 10% off",
          link: "/courses/texas-gold",
          aboutText:
            "Our Gold Package is our flag-bearer training pipeline. By compiling all baseline mandatory hours along with a state-of-the-art diagnostic prep simulator matrix, it eliminates ambiguity from test day. This package adapts perfectly for prospective agents needing extensive exam preparation tools and simulated test questions.",
          whatsIncluded: [
            "All 6 Mandatory Core Core Courses (180 Hours)",
            "Advanced State & National Exam Prep Engine Access",
            "Unlimited Simulated Practice Exams with Timers",
            "Comprehensive Flashcard Study Decks Database",
            "Licensed Instructor Priority Email Assistance Line",
            "12 Months Complete Access & Strategy Support Plan",
          ],
          coursesIncluded: [
            {
              id: 21,
              title: "Principles of Real Estate I (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 22,
              title: "Principles of Real Estate II (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 23,
              title: "Law of Agency (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 24,
              title: "Law of Contracts (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 25,
              title: "Promulgated Contract Forms (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 26,
              title: "Real Estate Finance (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 27,
              title: "National & State Exam Prep Add-on Module",
              tag: "INCLUDED PRO FOR FREE",
              tagClass: "tag-even",
              image:
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 113,
          name: "Texas PLATINUM 180 Hour Fast Track License Package",
          description:
            "The most comprehensive package. We pay for your state exam and provide everything you need to succeed.",
          price: "389",
          hours: 180,
          featured: false,
          promotext: "Use code TEXAS for 10% off",
          badge: "Best Value",
          badgeClass: "bg-success",
          badgePosition: "right",
          link: "/courses/texas-platinum",
          aboutText:
            "The absolute pinnacle of real estate licensing preparation in Texas. Our Platinum track completely takes care of your educational barriers and features a 110% financial pass safety buffer. We reimburse your state exam fees, and supply premium learning aids like our signature Master Math module tutorials.",
          whatsIncluded: [
            "All 180 Core Course Hours (TREC Approved)",
            "Included Voucher for State Examination Testing Fees",
            "Premium Master Math Tutorial Calculation System",
            "110% Money-Back Passing Guarantee Insurance",
            "Direct Phone + Email Access to Licensed Texas Mentors",
            "Priority Live Technical Support Service Level Agreement",
          ],
          coursesIncluded: [
            {
              id: 31,
              title: "Principles of Real Estate I (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 32,
              title: "Principles of Real Estate II (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 33,
              title: "Law of Agency (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 34,
              title: "Law of Contracts (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 35,
              title: "Promulgated Contract Forms (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 36,
              title: "Real Estate Finance (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 37,
              title: "Advanced Prep Matrix & Math Genius Pack",
              tag: "PLATINUM EXCLUSIVE",
              tagClass: "tag-even",
              image:
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
      ],
      featureGroups: [
        {
          category: "90-Hour Real Estate License Education",
          features: [
            { name: "100% Online", silver: true, gold: true, platinum: true },
            {
              name: "Study at Your Own Pace",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "State Of The Art Delivery Platform",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "Licensed Instructors",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "All Six Courses Required by the State",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "Take up to 12 Months to Complete",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "Over 100,000 Students Served",
              silver: true,
              gold: true,
              platinum: true,
            },
          ],
        },
        {
          category: "Course Practice & State Exam Prep",
          features: [
            {
              name: "Extensive Exam Prep",
              silver: false,
              gold: true,
              platinum: true,
            },
            {
              name: "Master Math Tutorial",
              silver: false,
              gold: false,
              platinum: true,
            },
          ],
        },
        {
          category: "Career Development & License Renewal",
          features: [
            {
              name: "Both Courses Required by the State",
              silver: false,
              gold: false,
              platinum: true,
            },
          ],
        },
      ],
      guide: {
        title: "OFFICIAL REAL ESTATE LICENSING COURSES",
        intro:
          "Our TEXAS REAL ESTATE LICENSE packages come complete with everything required by the state in order to meet the educational requirements to sit for the real estate license state exam, and more! We'll be with you every step of the way with our award-winning customer service and licensed instructors. You can do this!",
        navItems: [
          { id: "rule-3day", title: "The 3-Day Rule" },
          { id: "guarantee", title: "110% Guarantee" },
        ],
        sections: [
          {
            id: "rule-3day",
            step: 1,
            title: "The 3-Day Rule",
            type: "three-day-rule",
            body: "We will not issue your certificate of completion for this course unless 3 days have elapsed since the date/time you started the course. Your participation in this course must not exceed 12 hours per day.",
            timeline: {
              startLabel: "Start Date",
              startValue: "March 2, 11:00 AM",
              endLabel: "Soonest Exam",
              endValue: "March 4, 6:00 AM",
              note: "Calculation: 3 days of course content duration limited by the 12-hour daily maximum.",
            },
          },
          {
            id: "guarantee",
            step: 2,
            title: "110% Money-Back Guarantee",
            type: "guarantee",
            body: "To qualify for the 110% money-back guarantee, the following conditions must be met:",
            checks: [
              {
                text: "All courses completed within 6 months of enrollment",
                excluded: false,
              },
              {
                text: "All exam prep completed prior to state examination",
                excluded: false,
              },
              {
                text: "Sit for state exam within 30 days of final completion",
                excluded: false,
              },
              {
                text: "Silver package (no exam prep) is excluded from this guarantee",
                excluded: true,
              },
            ],
          },
        ],
      },
      individualCourses: {
        title: "Texas CE Single Courses",
        courses: [
          {
            id: 121,
            title: "CE Real Estate Finance and Investing #51649",
            hours: 4,
            price: "19.95",
            tag: "Even",
            tagClass: "tag-even",
            link: "/courses/ce-finance-investing",
            image:
              "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",

            // Centralized Details Page Data
            aboutText:
              "Master the core underpinnings of mortgage calculations, property valuation models, and real estate asset analysis. This course satisfies elective targets while equipping you with the practical tools needed to evaluate suburban and commercial property portfolios confidently in the Texas market.",
            whatsIncluded: [
              "4 Hours of Core Elective Credit Approved by TREC",
              "In-Depth Investment Risk Analysis Frameworks",
              "Capitalization Index & Cashflow Management Tools",
              "100% Online & Completely Self-Paced Platform Access",
            ],
            coursesIncluded: [
              {
                id: 101,
                title: "Real Estate Investment Modeling & Risk (2 Hrs)",
                image:
                  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
              },
              {
                id: 102,
                title: "Texas Finance Underwriting Standards (2 Hrs)",
                image:
                  "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },

          {
            id: 122,
            title: "CE Texas Contemporary Trends in Real Estate #51689",
            hours: 3,
            price: "19.95",
            tag: "Even",
            tagClass: "tag-even",
            link: "/courses/ce-contemporary-trends",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",

            // Centralized Details Page Data
            aboutText:
              "Stay ahead of shifting consumer behaviors, prop-tech integration, and modern brokerage landscapes. This focused guide breaks down the legal obligations and market realities altering how transactions occur inside the fast-paced Texas urban centers.",
            whatsIncluded: [
              "3 Hours of TREC Continuing Education Credit",
              "Analysis of Predictive Tech & Digital Automation Risks",
              "Shifting Demographic Maps & Urban Housing Trends",
              "Instant Electronic Credit Upload to the TREC Registry",
            ],
            coursesIncluded: [
              {
                id: 201,
                title: "Prop-Tech Integration & Asset Dynamics (1.5 Hrs)",
                image:
                  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
              },
              {
                id: 202,
                title: "Texas Urban Development Systems (1.5 Hrs)",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },

          {
            id: 123,
            title: "CE Texas Modern Marketing #51576",
            hours: 30,
            price: "99.95",
            tag: null,
            tagClass: "",
            link: "/courses/ce-modern-marketing",
            image:
              "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",

            // Centralized Details Page Data
            aboutText:
              "A high-impact course designed to transform your client acquisition funnels while strictly preserving regulatory compliance. Learn target market mapping, advanced social media lead generation setups, and brand building without violating TREC advertising guidelines.",
            whatsIncluded: [
              "30 Full Hours of Complete Elective Renewal Credits",
              "Digital Branding Liability & Risk Controls Suite",
              "Automated Customer Acquisition Lead Blueprint",
              "12 Months Unrestricted Desktop and Mobile Portal Access",
            ],
            coursesIncluded: [
              {
                id: 301,
                title: "TREC Advertising Rules & Compliance (10 Hrs)",
                image:
                  "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
              },
              {
                id: 302,
                title: "Digital Brand Management Automation (10 Hrs)",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
              {
                id: 303,
                title: "Social Media Client Funnel Systems (10 Hrs)",
                image:
                  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },

          {
            id: 124,
            title: "CE Texas Short Sales #51559",
            hours: 30,
            price: "99.95",
            tag: null,
            tagClass: "",
            link: "/courses/ce-short-sales",
            image:
              "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",

            // Centralized Details Page Data
            aboutText:
              "Navigate distressed property markets cleanly with our masterclass on pre-foreclosure listings and short sales. This curriculum focuses heavily on managing multi-lender processing matrixes, configuring complete files, and balancing strict statutory timelines.",
            whatsIncluded: [
              "30 Core TREC Approved Real Estate Elective Hours",
              "Distressed Property Underwriting & Documentation Sets",
              "Lender Package Coordination Mechanics Architecture",
              "Direct Priority Email Queue Support with Instructors",
            ],
            coursesIncluded: [
              {
                id: 401,
                title: "Pre-Foreclosure Mechanics & Code Compliance (15 Hrs)",
                image:
                  "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
              },
              {
                id: 402,
                title:
                  "Short Sale Negotiations & Document Structuring (15 Hrs)",
                image:
                  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
        ],
      },
    },

    // ── First Renewal ─────────────────────────────────────
    renewal: {
      banner:
        "Click Here to Purchase Texas SAE Courses. Existing Students Will Need to Create A New User Account.",
      packages: null,
      featureGroups: null,
      guide: {
        title: "Texas Real Estate SAE Courses",
        intro:
          "Get your license renewed with Train Agents. Complete step-by-step guide to maintaining your Texas real estate license with our TREC-approved Salesperson Apprentice Education (SAE).",
        navItems: [
          { id: "sae-courses", title: "Texas SAE Courses" },
          { id: "proctor", title: "Proctor Info" },
          { id: "three-day", title: "3 Day Rule" },
        ],
        sections: [
          {
            id: "sae-courses",
            step: 131,
            title: "Texas SAE Courses",
            type: "grid",
            gridItems: [
              "If you are renewing your Texas real estate salespersons license for the first time, active or inactive, you must complete the 98-Hour SAE course package.",
              "If you have been made a supervisor by your broker you need to take the 6-hour Broker Responsibility course in addition to the 96-Hour SAE courses to renew.",
              "TREC now requires providers to post credits for all SAE completions. All students taking our TREC SAE courses will be asked to provide their license number upon course launch.",
              "You may not defer SAE requirements. Your license will not be renewed until you complete the required education.",
            ],
          },
          {
            id: "proctor",
            step: 132,
            title: "Proctor Info:",
            type: "checklist",
            checkItems: [
              "The employees at official testing or learning/tutoring centers;",
              "Librarians at a school, university, or public library;",
              "College or university administrators, faculty, or academic advisors",
              "Clergy who are affiliated with a specific temple, synagogue, mosque, or church.",
              "Educational officers of a military installation or correctional facility.",
              "An authorized notary.",
              "Members of the court system – Judge, Justice of the peace, magistrates, and prosecutors.",
              "Law Enforcement Officers – Sergeant, lieutenant, or captain",
            ],
          },
          {
            id: "three-day",
            step: 133,
            title: "3 Day Rule",
            type: "three-day-rule",
            body: "We will not and cannot issue a certificate of completion for this course unless 3 days have elapsed since the date/time you started the course. Your participation in this course must not exceed 12 hours per day.",
            alert:
              "This is a strict TREC regulatory requirement that cannot be bypassed.",
            timeline: null,
          },
        ],
      },
      individualCourses: null,
    },

    // ── Continuing Education ──────────────────────────────
    ce: {
      packages: [
        {
          id: 141,
          name: "18-Hour Texas CE-With Elective Topic-Fundamentals of Investing",
          description:
            "An 18 hour Texas real estate license renewal package that includes the mandated Legal I, Legal II, and the Mandatory Contracts Course.",
          price: "79.95",
          hours: 18,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/texas-ce-investing",
          aboutText:
            "This mandatory 18-Hour renewal bundle fulfills your biannual TREC criteria effortlessly. Featuring dynamic analytical tracking modules regarding property market cashflows and real estate portfolios, it satisfies legal updates and elective targets simultaneously.",
          whatsIncluded: [
            "4-Hour Legal Update I Certification (#47600)",
            "4-Hour Legal Update II Certification (#47601)",
            "3-Hour Contract Law Broker Component Course",
            "7-Hour Specialized Real Estate Investing Strategy Elective",
            "Instant Electronic Credit Reporting to TREC Portal Registry",
          ],
          coursesIncluded: [
            {
              id: 51,
              title: "Legal Update I (#47600)",
              image:
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 52,
              title: "Legal Update II (#47601)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 53,
              title: "Mandatory Contract Law Review",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 54,
              title: "Fundamentals of Real Estate Investing Elective",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 142,
          name: "18-Hour Texas CE-With Elective Topic-Contemporary Financing",
          description:
            "An 18 hour Texas real estate license renewal package that includes the mandated Legal I, Legal II, and the Mandatory Contracts Course.",
          price: "79.95",
          hours: 18,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/texas-ce-financing",
          aboutText:
            "Stay abreast of trending underwriting metrics, lending compliance shifts, and secondary mortgage operations. This module bundles the absolute legal necessities with a deeply relevant modern financial industry landscape blueprint.",
          whatsIncluded: [
            "TREC Legal Update I (4 Credit Hours)",
            "TREC Legal Update II (4 Credit Hours)",
            "Promulgated Contracts Rule Updates (3 Credit Hours)",
            "Contemporary Financial Framework Elective (7 Credit Hours)",
          ],
          coursesIncluded: [
            {
              id: 61,
              title: "Legal Update I (#47600)",
              image:
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 62,
              title: "Legal Update II (#47601)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 63,
              title: "Mandatory Contracts Component",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 64,
              title: "Contemporary Mortgage Financing Systems",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 143,
          name: "18-Hour Texas CE-With Elective Topic-Contemporary Trends",
          description:
            "An 18 hour Texas real estate license renewal package that includes the mandated Legal I, Legal II, and the Mandatory Contracts Course.",
          price: "79.95",
          hours: 18,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/texas-ce-trends",
          aboutText:
            "This program provides structural clarity surrounding recent demographic transformations, technological deployment inside brokerage operations, and shifting market dynamics dominating urban and suburban property spaces across Texas.",
          whatsIncluded: [
            "Legal Update I & II Core Credentials (8 Hours)",
            "Texas Real Estate Contract Processes (3 Hours)",
            "Contemporary Trends & Predictive Tech Elective (7 Hours)",
          ],
          coursesIncluded: [
            {
              id: 71,
              title: "Legal Update I & II Series Pack",
              image:
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 72,
              title: "TREC Promulgated Form Contracts Review",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 73,
              title: "Contemporary Trends in Real Estate Operations",
              image:
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 4,
          name: "18-Hour Texas CE-With Elective Topic-Finance and Investing",
          description:
            "An 18 hour Texas real estate license renewal package that includes the mandated Legal I, Legal II, and the Mandatory Contracts Course.",
          price: "79.95",
          hours: 18,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/texas-ce-finance-investing",
          aboutText:
            "Fulfill your mandatory CE obligations with an extensive curriculum reviewing asset risk, capitalization indexes, and contract processing safety protocols.",
          whatsIncluded: [
            "Legal Update I & II Integration",
            "Contracts Processing Frameworks",
            "Investment Property Underwriting Systems",
          ],
          coursesIncluded: [
            {
              id: 74,
              title: "Legal & Investing Comprehensive Framework",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 5,
          name: "18-Hour Texas CE-With Elective Topic-Modern Marketing",
          description:
            "An 18 hour Texas real estate license renewal package that includes the mandated Legal I, Legal II, and the Mandatory Contracts Course.",
          price: "79.95",
          hours: 18,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/texas-ce-modern-marketing",
          aboutText:
            "Combines strict regulatory updates with high-efficiency modern client acquisition methodologies, digital automation, and real estate brand operations guidelines.",
          whatsIncluded: [
            "TREC Core Compliance Access",
            "Social Media & Brand Liability Risk Controls",
          ],
          coursesIncluded: [
            {
              id: 75,
              title: "Legal Essentials + Digital Brand Marketing",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 6,
          name: "18-Hour Texas CE-With Elective Topic-Real Estate Statutes",
          description:
            "An 18 hour Texas real estate license renewal package that includes the mandated Legal I, Legal II, and the Mandatory Contracts Course.",
          price: "79.95",
          hours: 18,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/texas-ce-real-estate-statutes",
          aboutText:
            "A detailed review of statutory changes, liability management parameters, and procedural laws affecting brokerages in Texas.",
          whatsIncluded: [
            "Legal Update Modules I & II",
            "Texas Real Estate Statutes Framework",
          ],
          coursesIncluded: [
            {
              id: 76,
              title: "Statutes Review and Contract Management Core",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 7,
          name: "18-Hour Texas CE-With Elective Topic-Short Sales",
          description:
            "An 18 hour Texas real estate license renewal package that includes the mandated Legal I, Legal II, and the Mandatory Contracts Course.",
          price: "79.95",
          hours: 18,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/texas-ce-short-sales",
          aboutText:
            "Master pre-foreclosure coordination steps, short sale negotiations, and lender package configurations while maintaining absolute statutory code compliance.",
          whatsIncluded: [
            "8 Hours Legal Updates",
            "3 Hours Contracts Course",
            "7 Hours Short Sale Coordination Mechanics",
          ],
          coursesIncluded: [
            {
              id: 77,
              title: "Legal Core alongside Distressed Property Short Sales",
              image:
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 8,
          name: "8 Hour Legal Update I #47600 and Legal Update II #47601",
          description:
            "An 18 hour Texas real estate license renewal package that includes the mandated Legal I, Legal II, and the Mandatory Contracts Course.",
          price: "79.95",
          hours: 8,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/texas-ce-legal-updates",
          aboutText:
            "Perfect for active agents who already fulfilled their elective benchmarks independently and only require the official TREC Legal Update components to finalize renewal.",
          whatsIncluded: [
            "4 Hours Core Legal Update I (#47600)",
            "4 Hours Core Legal Update II (#47601)",
          ],
          coursesIncluded: [
            {
              id: 78,
              title: "Texas Legal Update I & II Standalone Track",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
      ],
      featureGroups: null,
      guide: null,
      individualCourses: {
        title: "Texas CE Single Courses",
        courses: [
          {
            id: 1,
            title: "CE Real Estate Finance and Investing #51649",
            image:
              "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            hours: 4,
            price: "19.95",
            tag: "Even",
            tagClass: "tag-even",
          },
          {
            id: 2,
            title: "CE Texas Contemporary Trends in Real Estate #51689",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 3,
            price: "19.95",
            tag: "Even",
            tagClass: "tag-even",
          },
          {
            id: 3,
            title: "CE Texas Modern Marketing #51576",
            image:
              "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "99.95",
            tag: null,
            tagClass: "",
          },
          {
            id: 4,
            title: "CE Texas Short Sales #51559",
            image:
              "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "99.95",
            tag: null,
            tagClass: "",
          },
        ],
      },
    },

    // ── Broker's License ──────────────────────────────────
    broker: {
      packages: [
        {
          id: 151,
          name: "Texas 270-Hour Broker Package",
          description:
            "This 270-HOUR package is designed for current Texas salespersons who are looking to add to their hours to obtain their individual real estate brokers' license.",
          price: "599",
          hours: 270,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/texas-broker",
          aboutText:
            "Elevate your real estate career to structural independence with the comprehensive 270-Hour Texas Broker License track. Specially aggregated to assist seasoned salespeople in clearing advanced qualification hurdles seamlessly. Fulfill your prerequisite coursework loops under our accredited system.",
          whatsIncluded: [
            "Complete 270 Hours of Broker-Specific Core Competencies",
            "Accredited Course Curriculum Transcripts Approved by TREC",
            "Self-Paced Dashboard Accessible Across All Devices",
            "Dedicated Premium Helpline and Licensing Advisors Support",
          ],
          coursesIncluded: [
            {
              id: 81,
              title: "Principles of Real Estate I (30 Hours Course Module)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 82,
              title: "Advanced Brokerage Management Strategy (30 Hours)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 83,
              title: "Texas Real Estate Finance 451 Framework (30 Hours)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 84,
              title: "Principles of Real Estate II (30 Hours Certification)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
      ],
      featureGroups: null,
      guide: null,
      individualCourses: {
        title: "Courses Included in This Package",
        subtitle: "",
        courses: [
          {
            id: 1,
            title: "Principles of Real Estate I 02712-REQC",
            image:
              "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "39.95",
            tag: null,
            tagClass: "",
          },
          {
            id: 2,
            title: "National Exam Prep Course",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "119.95",
            tag: "EXPIRED – NEW VERSION AVAILABLE",
            tagClass: "tag-expired",
          },
          {
            id: 3,
            title: "Texas Real Estate Finance 451",
            image:
              "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "99.95",
            tag: null,
            tagClass: "",
          },
          {
            id: 4,
            title: "Principles of Real Estate II 02713-REQC",
            image:
              "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "99.95",
            tag: null,
            tagClass: "",
          },
        ],
      },
    },
  },

  // ─── ALL data lives here in the page ─────────────────────
  washingtonContentData: {
    // ── Get Your License ──────────────────────────────────
    license: {
      packages: [
        {
          id: 211,
          name: "Washington Silver 90-Hour Broker Package",
          description:
            "Includes all courses required by the state, including: Legal Update I, Legal Update II, Mandatory Contracts, and Fundamentals of Investing.",
          price: "219",
          hours: 90,
          featured: false,
          badge: null,
          badgeClass: "",
          badgePosition: "",
          promotext: "Use code WASHINGTON for 10% off",
          link: "/courses/washington-silver",

          // Centralized Details Page Data
          aboutText:
            "The Washington Silver 90-Hour package is engineered specifically to satisfy the Department of Licensing (DOL) foundational broker requirements seamlessly. Gain instant access to a responsive, premium educational dashboard tailored for self-paced progression, enabling you to master critical regulatory elements on your own timing.",
          whatsIncluded: [
            "100% Online & Mobile Friendly Course Layout",
            "Official State-Approved Washington DOL Course Material",
            "Direct Email Support Channels with Licensed Instructors",
            "Mandatory Real Estate Fundamentals (60 Hours) Core",
            "Mandatory Real Estate Practices (30 Hours) Core",
            "Full 12-Month Access Window Allotment Plan",
          ],
          coursesIncluded: [
            {
              id: 911,
              title: "Real Estate Fundamentals (60 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 912,
              title: "Real Estate Practices (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },

        {
          id: 212,
          name: "Washington GOLD 90-Hour Broker Package",
          description:
            "Everything in silver plus advanced exam prep, practice exams, and additional study materials to help you pass the state exam on the first try.",
          price: "249",
          hours: 90,
          featured: true,
          badge: "Most Popular",
          badgeClass: "bg-primary",
          badgePosition: "center",
          promotext: "Use code WASHINGTON for 10% off",
          link: "/courses/washington-gold",

          // Centralized Details Page Data
          aboutText:
            "Our Gold track represents our flag-bearer training pipeline for upcoming Washington brokers. By combining all standard mandatory learning blocks with an advanced, adaptive state and national practice exam simulator engine, this package eliminates ambiguity and prepares you directly for test day hurdles.",
          whatsIncluded: [
            "Full 90 Hour Core DOL License Prerequisites Bundle",
            "Advanced State & National Exam Prep Engine Access",
            "Unlimited Simulated Practice Exams with Live Timers",
            "Comprehensive Flashcard Study Decks Database",
            "Priority Instructor Email Support Escalation Route",
            "12 Months Complete Access & Strategy Support Plan",
          ],
          coursesIncluded: [
            {
              id: 921,
              title: "Real Estate Fundamentals (60 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 922,
              title: "Real Estate Practices (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 923,
              title: "Washington Exam Prep Companion Module",
              tag: "INCLUDED PRO FOR FREE",
              tagClass: "tag-even",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },

        {
          id: 213,
          name: "Washington PLATINUM 90-Hour Broker License Package",
          description:
            "The most comprehensive package. We pay for your state exam and provide everything you need to succeed.",
          price: "173",
          hours: 90,
          featured: false,
          badge: "Best Value",
          badgeClass: "bg-success",
          badgePosition: "right",
          promotext: "Use code WASHINGTON for 10% off",
          link: "/courses/washington-platinum",

          // Centralized Details Page Data
          aboutText:
            "The absolute pinnacle of real estate licensing preparation in Washington State. Our Premium Platinum track handles your educational prerequisites completely and covers your initial structural financial risks. We provide full vouchers for your state examination testing fees alongside a pass insurance safety net.",
          whatsIncluded: [
            "Complete 90 Hours Core Broker License Track",
            "Included Voucher for State Examination Testing Fees",
            "Premium Master Math Tutorial Calculation System",
            "110% Money-Back Passing Guarantee Insurance",
            "Direct Phone + Email Access to Licensed Mentors",
            "Priority Live Technical Support Service Level Agreement",
          ],
          coursesIncluded: [
            {
              id: 931,
              title: "Real Estate Fundamentals (60 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 932,
              title: "Real Estate Practices (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 933,
              title: "Advanced Prep Matrix & Math Genius Pack",
              tag: "PLATINUM EXCLUSIVE",
              tagClass: "tag-even",
              image:
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
      ],
      // Drives FeatureTable
      featureGroups: [
        {
          category: "180-Hour Real Estate License Education",
          features: [
            { name: "100% Online", silver: true, gold: true, platinum: true },
            {
              name: "Study at Your Own Pace",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "State Of The Art Delivery Platform",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "Licensed Instructors",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "All Six Courses Required by the State",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "Take up to 12 Months to Complete",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "Over 100,000 Students Served",
              silver: true,
              gold: true,
              platinum: true,
            },
          ],
        },
        {
          category: "Course Practice & State Exam Prep",
          features: [
            {
              name: "Extensive Exam Prep",
              silver: false,
              gold: true,
              platinum: true,
            },
            {
              name: "Master Math Tutorial",
              silver: false,
              gold: false,
              platinum: true,
            },
          ],
        },
        {
          category: "Career Development & License Renewal",
          features: [
            {
              name: "We pay for your second attempt, $43 state exam fee",
              silver: false,
              gold: false,
              platinum: true,
            },
          ],
        },
      ],
      // Drives StateGuide
      guide: null,
      // Individual courses below packages (optional)
      individualCourses: {
        title: "Washington Individual License Courses",
        courses: [
          {
            id: 221,
            title: "National Specific Exam Prep",
            hours: 0,
            price: "39.95",
            tag: "EXPIRED – NEW VERSION AVAILABLE",
            tagClass: "tag-expired",
            link: "/courses/wa-national-prep",
            image:
              "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",

            // Centralized Details Page Data
            aboutText:
              "A specialized, exam-calibrated simulation engine built to completely conquer the national section of the broker examination. Features real-time error tracking and conceptual breakdowns for standard industry compliance requirements.",
            whatsIncluded: [
              "Comprehensive National Exam Simulator Engine Access",
              "Over 1,200 High-Yield Mock Test Questions Database",
              "Detailed Answers and Regulatory Reasoning Blueprints",
              "100% Mobile Responsive Interface Workspace Layout",
            ],
            coursesIncluded: [
              {
                id: 941,
                title: "National Brokerage Simulations Engine",
                image:
                  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 222,
            title: "Real Estate Fundamentals",
            hours: 60,
            price: "119.95",
            tag: "Even",
            tagClass: "tag-even",
            link: "/courses/wa-real-estate-fundamentals",
            image:
              "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",

            // Centralized Details Page Data
            aboutText:
              "The essential core 60-hour module mandatory for satisfying Washington State Department of Licensing (DOL) criteria. This program systematically builds down critical understandings of ownership structures, titles, transfer laws, and real estate math systems.",
            whatsIncluded: [
              "60 Official DOL Approved Core Licensing Hours",
              "In-Depth Property Valuation and Title Law Suites",
              "Integrated Knowledge Check Sandboxes and Quizzes",
              "Automated Institutional Digital Course Certificate",
            ],
            coursesIncluded: [
              {
                id: 951,
                title: "Property Rights & Valuation Frameworks",
                image:
                  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
              },
              {
                id: 952,
                title: "Title Ownership & Statutory Conveyances",
                image:
                  "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 223,
            title: "Real Estate Practices",
            hours: 30,
            price: "99.95",
            tag: null,
            tagClass: "",
            link: "/courses/wa-real-estate-practices",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",

            // Centralized Details Page Data
            aboutText:
              "Fulfill the final mandatory 30-hour block required to establish your active broker qualifications. Focuses explicitly on practical application loops: marketing compliance metrics, listing setup structures, escrow coordination, and agency boundaries.",
            whatsIncluded: [
              "30 Official DOL Approved Core Licensing Hours",
              "Agency Relationship Operations & Practical Suite",
              "Listing Configurations & Escrow Management Systems",
              "Full 12 Months Unrestricted Student Portal Access",
            ],
            coursesIncluded: [
              {
                id: 961,
                title: "Operational Listing and Closing Contracts",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 224,
            title: "Washington Exam Prep Course",
            hours: 0,
            price: "39.95",
            tag: null,
            tagClass: "",
            link: "/courses/wa-state-exam-prep",
            image:
              "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",

            // Centralized Details Page Data
            aboutText:
              "An elite exam-prep toolkit explicitly built around specific Washington State licensing laws and regulatory updates. Overcome ambiguity surrounding real estate licensing conditions, disciplinary boards, and trust accounting requirements.",
            whatsIncluded: [
              "Specialized State-Specific Exam Diagnostic Engine",
              "Comprehensive Washington DOL Law Review Blueprints",
              "Unlimited Timed Simulated Test Question Configurations",
              "Instant Electronic Score Analysis Reports Tracking",
            ],
            coursesIncluded: [
              {
                id: 971,
                title: "Washington DOL Statutory Rules Engine",
                image:
                  "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
        ],
      },
    },

    // ── First Renewal ─────────────────────────────────────
    renewal: {
      // ── Packages ──────────────────────────────────────────
      packages: [
        {
          id: 231,
          name: "90-Hour 1st license renewal. Elective Topic-Advanced Law plus Fair Housing",
          description:
            "This package contains everything required by the Washington DOL for Washington real estate brokers renewing their license for the 1st time.",
          price: "149.95",
          hours: 90,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/wa-renewal-advanced-law",

          // Details Page Data
          aboutText:
            "Fulfill your complete first-year Washington broker renewal criteria smoothly. This 90-hour blueprint directly emphasizes the required Washington Core, Fair Housing compliance, and advanced legal liabilities designed to safely scale your independent transaction operations.",
          whatsIncluded: [
            "30-Hour Advanced Real Estate Practices Core Module",
            "30-Hour Real Estate Law Deep-Dive Curriculum",
            "3 Core Hours of Washington Fair Housing Specific Training",
            "3 Core Hours of Washington Current Legal Updates",
            "100% Online & Completed At Your Own Pace Dashboard",
            "Direct Electronic Course Completion Reporting to the DOL",
          ],
          coursesIncluded: [
            {
              id: 1101,
              title: "Advanced Real Estate Practices (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 1102,
              title: "Advanced Real Estate Law (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 1103,
              title: "Washington Core & Fair Housing Framework (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 232,
          name: "90-Hour 1st License renewal. Elective Topics-Contemporary Trends, Modern Marketing, Investing and Fair Housing",
          description:
            "This package contains everything required by the Washington DOL for Washington real estate brokers renewing their license for the 1st time.",
          price: "149.95",
          hours: 90,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/wa-renewal-trends-marketing",

          // Details Page Data
          aboutText:
            "Tailored for growth-focused brokers completing their first structural renewal. Beyond mandatory state metrics, this track provides high-value electives covering current market trends and customer lead funnels, matching strict advertising rules.",
          whatsIncluded: [
            "30-Hour Advanced Real Estate Practices Mandatory Block",
            "Contemporary Trends & Investment Analysis Matrix",
            "Modern Digital Lead Marketing and Brand Rules",
            "3 Hours Washington Mandatory Fair Housing Integration",
            "Instant Certificate Availability Upon Passing Exams",
            "Full 12-Month Access Window on Mobile and Desktop",
          ],
          coursesIncluded: [
            {
              id: 1201,
              title: "Advanced Real Estate Practices (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 1202,
              title: "Modern Marketing & Contemporary Trends (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 1203,
              title: "Real Estate Investment Principles (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 233,
          name: "90-Hour 1st License renewal. Elective Topic-Business Management and Fair Housing",
          description:
            "This package contains everything required by the Washington DOL for Washington real estate brokers renewing their license for the 1st time.",
          price: "149.95",
          hours: 90,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/wa-renewal-business-management",

          // Details Page Data
          aboutText:
            "Transition seamlessly from basic transaction agent to a strategic operator. This package covers firm structure workflows, business entity selection configurations, financial tracking protocols, and mandatory state Fair Housing updates.",
          whatsIncluded: [
            "30-Hour Advanced Real Estate Practices Statutory Core",
            "30-Hour Business Management Operations Deep-Dive",
            "3-Hour Washington State Approved Fair Housing Guide",
            "Interactive Financial Modeling Templates Included",
            "Self-Paced Navigation with Priority Student Support",
            "Automated Direct Credit Submission directly to the DOL",
          ],
          coursesIncluded: [
            {
              id: 1301,
              title: "Advanced Real Estate Practices (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 1302,
              title: "Real Estate Business Management Fundamentals (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 1303,
              title: "Washington Core, Electives & Fair Housing (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 234,
          name: "90-Hour 1st License renewal. Elective Topic-Broker Management and Fair Housing",
          description:
            "This package contains everything required by the Washington DOL for Washington real estate brokers renewing their license for the 1st time.",
          price: "149.95",
          hours: 90,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/wa-renewal-broker-management",

          // Details Page Data
          aboutText:
            "Perfect for first-year brokers looking to move toward firm leadership or independent management positions. Focuses heavily on managing trust accounts, keeping transaction records compliant, and mitigating team risks.",
          whatsIncluded: [
            "30-Hour Mandatory Advanced Practices Module Block",
            "30-Hour Office Management and Supervision Framework",
            "3-Hour Fair Housing Statutory Regulatory Core Update",
            "Auditing Checklists for Firm Transaction Files",
            "Unlimited Quiz Testing Retakes in a Safe Sandbox Environment",
            "Complete Electronic Credit Filing to Washington DOL",
          ],
          coursesIncluded: [
            {
              id: 1401,
              title: "Advanced Real Estate Practices (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 1402,
              title: "Brokerage Office Supervision & Risk Management (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 1403,
              title: "Washington Law Electives & Fair Housing (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
      ],

      featureGroups: null,
      guide: null,

      // ── Individual Courses ────────────────────────────────
      individualCourses: {
        title: "Washington 1st License Renewal Courses",
        courses: [
          {
            id: 241,
            title: "CE Modern Marketing in Real Estate",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 9,
            price: "39.95",
            tag: "Even",
            tagClass: "tag-even",
            link: "/courses/wa-single-modern-marketing",

            // Details Page Data
            aboutText:
              "Upgrade your digital lead acquisition setups while keeping your branding aligned with Washington state guidelines. Learn to leverage localized digital campaigns, brand storytelling, and targeted social media tools efficiently.",
            whatsIncluded: [
              "9 DOL Approved Continuing Education Credit Hours",
              "Digital Brand Management Liability Control Systems",
              "Automated Customer Acquisition Lead Flow Templates",
              "100% Online & Mobile Friendly Course Layout",
            ],
            coursesIncluded: [
              {
                id: 1501,
                title: "Digital Brand Management Automation",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 242,
            title: "Advanced Real Estate Law 30hr",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "39.95",
            tag: "Even",
            tagClass: "tag-even",
            link: "/courses/wa-single-advanced-law-30hr",

            // Details Page Data
            aboutText:
              "An in-depth, structured review of complex legal framework elements. Master land use guidelines, structural escrow liability boundaries, title conveyances, and consumer disclosure obligations specific to the Washington property landscape.",
            whatsIncluded: [
              "30 Full Mandatory/Elective Credit Hours for Renewal",
              "Deep Legal Code Analytics & Disclosures Risk Assortment",
              "Interactive Digital Quizzes & Real-World Case Studies",
              "Instant Generation of Verified Completion Certificate",
            ],
            coursesIncluded: [
              {
                id: 1601,
                title: "Land Use Control Systems & Title Rights",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
              {
                id: 1602,
                title: "Escrow Processes & Contract Enforcement Laws",
                image:
                  "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 243,
            title: "Advanced Real Estate Practices",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "29.95",
            tag: null,
            tagClass: "",
            link: "/courses/wa-single-advanced-practices",

            // Details Page Data
            aboutText:
              "Satisfy your primary mandatory 30-hour first-time renewal requirement. This framework focuses on real-world transaction management, listing setups, consumer advocacy compliance, and advanced negotiation strategies.",
            whatsIncluded: [
              "30 Mandatory Washington DOL Renewal Prerequisite Hours",
              "Operational Listing Configurations & Risk Management Systems",
              "Advanced Negotiation Checklists & Client Representation Kits",
              "12 Months Complete Desktop and Mobile Dashboard Access",
            ],
            coursesIncluded: [
              {
                id: 1701,
                title: "Operational Listing Contracts & Disclosures",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 244,
            title: "Real Estate Brokerage Management",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "29.95",
            tag: null,
            tagClass: "",
            link: "/courses/wa-single-brokerage-management",

            // Details Page Data
            aboutText:
              "A high-impact management overview built for aspiring supervisors. This course analyzes broker trust account regulations, compliance logs, auditing preparations, and operational liability guardrails.",
            whatsIncluded: [
              "30 Specialized Core Elective Renewal Credit Hours",
              "Trust Account Audit Checklists & Compliance Manuals",
              "Risk Containment Systems for Broker Operations Teams",
              "Direct Email Priority Lane Support with Active Instructors",
            ],
            coursesIncluded: [
              {
                id: 1801,
                title: "Trust Account Auditing & Regulatory Supervision",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
        ],
      },
    },

    // ── Continuing Education ──────────────────────────────
    ce: {
      packages: [
        {
          id: 251,
          name: "30-Hour CE Renewal Package: Advanced Practices plus CORE and Fair Housing",
          description:
            "This package contains everything required by the Washington DOL for Washington real estate brokers and managing brokers renewing their license.",
          price: "79.95",
          hours: 30,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/wa-ce-advanced-practices-pack",

          // Details Page Data
          aboutText:
            "Fulfill your ongoing continuing education milestones with a specialized focus on advanced procedural frameworks. This 30-hour curriculum seamlessly blends active state core updates, fair housing obligations, and professional practice mechanics to maximize client advocacy safety metrics.",
          whatsIncluded: [
            "3-Hour Mandatory Washington Real Estate Core Curriculum",
            "3-Hour Approved Washington Fair Housing Update",
            "24 Hours of Comprehensive Advanced Practices Electives",
            "100% Online self-paced progression workflow tracking",
            "Instant credit upload processing directly to the DOL database",
          ],
          coursesIncluded: [
            {
              id: 2101,
              title: "Advanced Real Estate Practices Elective (24 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 2102,
              title: "Washington Core & Fair Housing Update (6 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 252,
          name: "30-Hour CE Renewal Package: Advanced Law plus CORE and Fair Housing",
          description:
            "This package contains everything required by the Washington DOL for Washington real estate brokers and managing brokers renewing their license.",
          price: "79.95",
          hours: 30,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/wa-ce-advanced-law-pack",

          // Details Page Data
          aboutText:
            "A high-yield regulatory track structured for active real estate professionals. Deep-dive into structural changes across property development statutes, state legal adjustments, escrow liabilities, and mandatory state agency fair housing rules.",
          whatsIncluded: [
            "3-Hour Mandatory Washington Real Estate Core Standard",
            "3-Hour Approved Washington Fair Housing System Update",
            "24 Hours of Intensive Advanced Real Estate Law Electives",
            "12 Months of Unrestricted Portal Workspace Access",
            "Direct Certified Electronic Certificate Generation",
          ],
          coursesIncluded: [
            {
              id: 2201,
              title: "Advanced Real Estate Law Foundations (24 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 2202,
              title: "Washington Core & Fair Housing Update (6 Hrs)",
              image:
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 253,
          name: "30-Hour CE Renewal Package: Brokerage Management plus CORE and Fair Housing",
          description:
            "This package contains everything required by the Washington DOL for Washington real estate brokers and managing brokers renewing their license.",
          price: "79.95",
          hours: 30,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/wa-ce-brokerage-management-pack",

          // Details Page Data
          aboutText:
            "Calibrated for managing brokers and senior supervisors overseeing team pipelines. Review operational risk containment layouts, trust accounting compliance protocols, audit readiness checkpoints, and the mandatory state legal core.",
          whatsIncluded: [
            "3-Hour Mandatory Washington Real Estate Core Focus",
            "3-Hour Approved Washington Fair Housing System Update",
            "24 Hours of Brokerage Management Operational Review",
            "Auditing Checklists for Firm Transaction Records",
            "Automated Direct Credit Submission directly to the DOL",
          ],
          coursesIncluded: [
            {
              id: 2301,
              title: "Brokerage Office Supervision & Audits (24 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 2302,
              title: "Washington Core & Fair Housing Update (6 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 254,
          name: "30-Hour CE Renewal Package: Business Management plus CORE and Fair Housing",
          description:
            "This package contains everything required by the Washington DOL for Washington real estate brokers and managing brokers renewing their license.",
          price: "79.95",
          hours: 30,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/wa-ce-business-management-pack",

          // Details Page Data
          aboutText:
            "Perfect for business owners scaling independent firms or luxury teams within the state. This 30-hour block combines structural corporate mechanics, accounting layouts, tax structures, and required state compliance metrics.",
          whatsIncluded: [
            "3-Hour Mandatory Washington Real Estate Core Standard",
            "3-Hour Approved Washington Fair Housing System Update",
            "24 Hours of Real Estate Business Operations Electives",
            "Financial Dashboard & Modeling Templates Included",
            "Complete Electronic Credit Filing to Washington DOL",
          ],
          coursesIncluded: [
            {
              id: 2401,
              title: "Real Estate Business Operations & Planning (24 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 2402,
              title: "Washington Core & Fair Housing Update (6 Hrs)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 255,
          name: "30-Hour CE Renewal Package:Contemporary Trends, Modern Marketing, Finance and Investing, CORE and Fair Housing",
          description:
            "This package contains everything required by the Washington DOL for Washington real estate brokers and managing brokers renewing their license.",
          price: "79.95",
          hours: 30,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/wa-ce-trends-marketing-pack",

          // Details Page Data
          aboutText:
            "An elite modern elective bundle that elevates your day-to-day transaction processing capability. Covers prop-tech integrations, complex financial modeling, asset investment mapping, and advertising compliance mechanics.",
          whatsIncluded: [
            "3-Hour Mandatory Washington Real Estate Core Standard",
            "3-Hour Approved Washington Fair Housing System Update",
            "24 Hours split across Marketing, Trends, and Finance fields",
            "Interactive Risk Sandbox & Conversion Strategy Blueprints",
            "Direct Priority Email Support Lane with Instructors",
          ],
          coursesIncluded: [
            {
              id: 2501,
              title: "Modern Marketing & Contemporary Trends (12 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 2502,
              title: "Real Estate Finance & Investing Core (12 Hrs)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 2503,
              title: "Washington Core & Fair Housing Update (6 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 256,
          name: "30-Hour CE Renewal Package: Real Estate Law plus CORE and Fair Housing",
          description:
            "This package contains everything required by the Washington DOL for Washington real estate brokers and managing brokers renewing their license.",
          price: "79.95",
          hours: 30,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/wa-ce-standard-law-pack",

          // Details Page Data
          aboutText:
            "Maintain risk control alignment for your real estate business. This legal track goes over agency boundaries, contract elements, title structures, and state disciplinary frameworks clearly.",
          whatsIncluded: [
            "3-Hour Mandatory Washington Real Estate Core Focus",
            "3-Hour Approved Washington Fair Housing System Update",
            "24 Hours of Core Real Estate Law Curriculum Electives",
            "100% Mobile Responsive Interface Workspace Layout",
            "Certified Institutional Digital Certificate of Completion",
          ],
          coursesIncluded: [
            {
              id: 2601,
              title: "Standard Real Estate Law Electives (24 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 2602,
              title: "Washington Core & Fair Housing Update (6 Hrs)",
              image:
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 257,
          name: "30-Hour CE Renewal Package: Real Estate Practices plus CORE and Fair Housing",
          description:
            "This package contains everything required by the Washington DOL for Washington real estate brokers and managing brokers renewing their license.",
          price: "79.95",
          hours: 30,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/wa-ce-standard-practices-pack",

          // Details Page Data
          aboutText:
            "A practical, transaction-focused continuous training pipeline. This 30-hour course focuses on real-world transaction management, listing setups, consumer disclosure obligations, and advanced negotiation strategies.",
          whatsIncluded: [
            "3-Hour Mandatory Washington Real Estate Core Focus",
            "3-Hour Approved Washington Fair Housing System Update",
            "24 Hours of Practical Transaction Management Electives",
            "Self-Paced Navigation with Priority Student Support",
            "Instant electronic score upload tracking directly to the DOL",
          ],
          coursesIncluded: [
            {
              id: 2701,
              title: "Standard Real Estate Practices Electives (24 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 2702,
              title: "Washington Core & Fair Housing Update (6 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
      ],
      featureGroups: null,
      guide: null,
      individualCourses: {
        title: "Washington CE Single Courses",
        courses: [
          {
            id: 261,
            title: "CE Real Estate Finance and Investing",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 9,
            price: "39.95",
            tag: "Even",
            tagClass: "tag-even",
            link: "/courses/wa-single-ce-finance",

            // Details Page Data
            aboutText:
              "Master mortgage configurations, asset valuation calculations, and tax liabilities. This course delivers deep insights for advising residential and investment clients inside the Washington state market.",
            whatsIncluded: [
              "9 Approved Continuing Education Credit Hours",
              "Cash Flow Modeling & Risk Underwriting Sheets",
              "Self-Paced Mobile-Native Layout Navigation Engine",
              "Immediate Electronic Completion Filing to the Registry",
            ],
            coursesIncluded: [
              {
                id: 2801,
                title: "Real Estate Investment Modeling & Asset Risk",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 262,
            title: "Advanced Real Estate Law 30hr",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "99.95",
            tag: "Even",
            tagClass: "tag-even",
            link: "/courses/wa-single-ce-advanced-law-30hr",

            // Details Page Data
            aboutText:
              "An intense, deep regulatory analysis of land disputes, disclosure liabilities, agency violations, and zoning laws. Excellent for long-term real estate professionals wanting to avoid liability risks.",
            whatsIncluded: [
              "30 Full Hours of Approved Continuing Education Credits",
              "Interactive Case Study Files on Real Estate Lawsuits",
              "Comprehensive Guide on State Statutory Disclosures",
              "Full 12-Month Access Window Allotment Plan",
            ],
            coursesIncluded: [
              {
                id: 2901,
                title: "Land Use Control Systems & Title Rights",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
              {
                id: 2902,
                title: "Escrow Processes & Contract Enforcement Laws",
                image:
                  "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 263,
            title: "Advanced Real Estate Practices",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "99.95",
            tag: null,
            tagClass: "",
            link: "/courses/wa-single-ce-advanced-practices",

            // Details Page Data
            aboutText:
              "Fulfill your practical prerequisite obligations with an interactive program focused on modern listing automation, escrow management sequences, and contract writing structures.",
            whatsIncluded: [
              "30 Full Hours of Approved Continuing Education Credits",
              "Operational Contract Structuring Checklists and Manuals",
              "Advanced Negotiation Strategy Templates Pack",
              "100% Online & Mobile Friendly Course Layout",
            ],
            coursesIncluded: [
              {
                id: 3001,
                title: "Operational Listing Contracts & Disclosures",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 264,
            title: "Real Estate Brokerage Management",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "99.95",
            tag: null,
            tagClass: "",
            link: "/courses/wa-single-ce-brokerage-management",

            // Details Page Data
            aboutText:
              "Keep your brokerage firm fully secure against regulatory errors. This single module targets trust accounting rules, operational records systems, and agent supervision compliance patterns.",
            whatsIncluded: [
              "30 Full Hours of Approved Continuing Education Credits",
              "Trust Account Management & Audit Blueprints Suite",
              "Risk Containment Manuals for Team Formations",
              "Direct Email Priority Lane Support with Active Instructors",
            ],
            coursesIncluded: [
              {
                id: 3101,
                title: "Trust Account Auditing & Regulatory Supervision",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
        ],
      },
    },

    // ── Broker's License ──────────────────────────────────
    broker: {
      packages: [
        {
          id: 271,
          name: "Washington Managing Broker Package 90 Hours",
          description:
            "Complete your 90 hours of required real estate education to upgrade to a Managing Broker. Includes 30 hours of Brokerage Management, 30 hours of Business Management, and 30 hours of Advanced Real Estate Law.",
          price: "195",
          hours: 90,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/washington-broker",

          // Details Page Data
          aboutText:
            "The standard premium training pipeline for experienced brokers upgrading to a Managing Broker license in Washington. This 90-hour bundle brings together the three mandatory 30-hour state modules required to pass the advanced state exam cleanly.",
          whatsIncluded: [
            "30-Hour Real Estate Brokerage Management Core Required Block",
            "30-Hour Real Estate Business Management Core Required Block",
            "30-Hour Advanced Real Estate Law Core Required Block",
            "Full State Examination Study Guide Prep Packs",
            "Direct Instructor Phone & Email Support Escalations Lane",
            "Instant Electronic Certificate Submission to the DOL Registry",
          ],
          coursesIncluded: [
            {
              id: 3201,
              title: "Advanced Real Estate Law (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 3202,
              title: "Real Estate Brokerage Management (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 3203,
              title: "Real Estate Business Management (30 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
      ],
      featureGroups: null,
      guide: null,
      individualCourses: {
        title: "Courses Included in This Package",
        subtitle: "",
        courses: [
          {
            id: 272,
            title: "Advanced Real Estate Law",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "39.95",
            tag: null,
            tagClass: "",
            link: "/courses/wa-broker-advanced-law-30hr",

            // Details Page Data
            aboutText:
              "Master real estate legal code configurations. This 30-hour course breaks down land rights, deeds, contract challenges, escrow operations, and state disclosure rules.",
            whatsIncluded: [
              "30 Mandatory Managing Broker Prerequisite Credit Hours",
              "Zoning laws, environmental hazards, and closing systems data",
              "Interactive Quiz Assessments with Practice Sandboxes",
              "Full 12 Months Access Plan Across Desktop and Mobile",
            ],
            coursesIncluded: [
              {
                id: 3301,
                title: "Land Use Control Systems & Title Rights",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 273,
            title: "Real Estate Brokerage Management",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "119.95",
            tag: "EXPIRED – NEW VERSION AVAILABLE",
            tagClass: "tag-expired",
            link: "/courses/wa-broker-brokerage-management-30hr",

            // Details Page Data
            aboutText:
              "An elite command course tracking branch system rules, trust accounting audits, record archiving compliance, and supervision frameworks for team configurations.",
            whatsIncluded: [
              "30 Mandatory Managing Broker Prerequisite Credit Hours",
              "Real estate trust account audit blueprints manual set",
              "Brokerage liability mitigation framework blueprints",
              "Direct Priority Email Support with Active Instructors",
            ],
            coursesIncluded: [
              {
                id: 3401,
                title: "Trust Account Auditing & Regulatory Supervision",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 274,
            title: "Real Estate Business Management",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 30,
            price: "99.95",
            tag: null,
            tagClass: "",
            link: "/courses/wa-broker-business-management-30hr",

            // Details Page Data
            aboutText:
              "Transition effortlessly into senior brokerage leadership. Focuses heavily on entity layout selection, financial capital calculations, and organizational risk containment policies.",
            whatsIncluded: [
              "30 Mandatory Managing Broker Prerequisite Credit Hours",
              "Entity Selection Models & Corporate Operations Set",
              "Interactive Accounting & Financial Management Systems",
              "Automated Institutional Digital Course Certificate",
            ],
            coursesIncluded: [
              {
                id: 3501,
                title: "Real Estate Business Operations & Planning",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 275,
            title: "Current Issues in Washington Real Estate 2026-2027",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 3,
            price: "45.00",
            tag: null,
            tagClass: "",
            link: "/courses/wa-broker-current-issues-2026",

            // Details Page Data
            aboutText:
              "Stay completely updated on current real estate topics, revised statutory policies, case studies, and evolving consumer disclosure forms required by the state.",
            whatsIncluded: [
              "3 Core Hours of Washington DOL State Specific Training",
              "Analysis of Predictive Tech & Digital Automation Risks",
              "Updated Transaction Forms Compliance Auditing Kit",
              "Direct Priority Electronic Reporting Entry to the DOL Registry",
            ],
            coursesIncluded: [
              {
                id: 276,
                title: "Washington State Core Statutory Issues Module",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
        ],
      },
    },
  },

  // ─── ALL data lives here in the page ─────────────────────
  oregonContentData: {
    // ── Get Your License ──────────────────────────────────
    license: {
      packages: [
        {
          id: 311,
          name: "Oregon Broker Silver 150-Hour License Package",
          description:
            "Includes all foundational courses required by the Oregon Real Estate Agency (OREA), covering core principles, practices, law, and finance fundamentals.",
          price: "399",
          hours: 150,
          featured: false,
          badge: null,
          badgeClass: "",
          badgePosition: "",
          promotext: "Use code OREGON for 10% off",
          link: "/courses/oregon-silver",

          // Centralized Details Page Data
          aboutText:
            "The Oregon Broker Silver 150-Hour package provides the entire structured academic requirements mandated by the Oregon Real Estate Agency (OREA). Built entirely for flexible, self-paced access, this package gives you foundational legal, financial, and procedural frameworks necessary to challenge the official state broker licensing examination.",
          whatsIncluded: [
            "100% Online Mobile-First Adaptive Platform Access",
            "Complete 150-Hour OREA Approved Core Curriculum",
            "Direct Instructor Support Email Escalation Lines",
            "Integrated End-of-Course Regulatory Sandboxes & Quizzes",
            "Official Electronic Course Completion Tracking & Certification",
            "Full 12-Month Extended Student Portal Enrollment Window",
          ],
          coursesIncluded: [
            {
              id: 4101,
              title: "Real Estate Principles & Practices (60 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4102,
              title: "Oregon Real Estate Law & Agency (40 Hrs)",
              image:
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4103,
              title: "Real Estate Finance & Contracts (50 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },

        {
          id: 312,
          name: "Oregon Broker Gold 150-Hour Exam Prep Package",
          description:
            "Everything in our Silver tier plus an advanced Oregon test engine simulator, comprehensive practice exams, and hyper-focused study guides.",
          price: "429",
          hours: 150,
          featured: true,
          badge: "Most Popular",
          badgeClass: "bg-primary",
          badgePosition: "center",
          promotext: "Use code OREGON for 10% off",
          link: "/courses/oregon-gold",

          // Centralized Details Page Data
          aboutText:
            "Our flag-bearer Gold licensing pathway is explicitly optimized for maximizing first-attempt passing ratios. By combining the statutory 150-hour academic blueprint with our interactive national and state test prep simulator engines, you can identify comprehension gaps and build accurate exam timing metrics.",
          whatsIncluded: [
            "Complete 150-Hour Approved Oregon Broker Curriculum",
            "Advanced State & National Exam Prep Engine Subscriptions",
            "Unlimited Simulated Mock Exams with Live Countdown Timers",
            "Adaptive Performance Dashboards & Topic Error-Tracking",
            "Comprehensive Real Estate Terminology Flashcard Toolkits",
            "Priority Instructor Assistance Response Channels",
          ],
          coursesIncluded: [
            {
              id: 4201,
              title: "Real Estate Principles & Practices (60 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4202,
              title: "Oregon Real Estate Law & Agency (40 Hrs)",
              image:
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4203,
              title: "Real Estate Finance & Contracts (50 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4204,
              title: "Oregon State-Specific Exam Simulator Engine",
              tag: "GOLD EXCLUSIVE",
              tagClass: "tag-even",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },

        {
          id: 313,
          name: "Oregon Broker Platinum Comprehensive Pass Package",
          description:
            "The absolute pinnacle package. Includes all standard courses, premium math mastery tutorials, and our 100% state testing fee protection guarantee.",
          price: "357",
          hours: 150,
          featured: false,
          badge: "Best Value",
          badgeClass: "bg-success",
          badgePosition: "right",
          promotext: "Use code OREGON for 10% off",
          link: "/courses/oregon-platinum",

          // Centralized Details Page Data
          aboutText:
            "The Platinum Tier offers structural risk immunity for prospective Oregon real estate brokers. This premium bundle handles your foundational licensing hours, unlocks every exam-preparation matrix tool, adds real estate math masterclasses, and carries a financial guarantee that covers your testing costs.",
          whatsIncluded: [
            "Complete 150-Hour Approved Oregon Broker Curriculum",
            "Premium State & National Interactive Testing Engines",
            "Master Math Matrix Calculation Deep-Dive Video Guides",
            "First-Time Pass Guarantee or We Pay Your Exam Retake Fees",
            "Direct Phone & Messaging Access to Active Real Estate Mentors",
            "Priority VIP Technical and Academic Support Response Queue",
          ],
          coursesIncluded: [
            {
              id: 4301,
              title: "Real Estate Principles & Practices (60 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4302,
              title: "Oregon Real Estate Law & Agency (40 Hrs)",
              image:
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4303,
              title: "Real Estate Finance & Contracts (50 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4304,
              title: "Advanced Exam Prep Matricies & Master Math Packs",
              tag: "PLATINUM PROTECTION",
              tagClass: "tag-even",
              image:
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
      ],
      featureGroups: [
        {
          category: "150-Hour Real Estate License Education",
          features: [
            { name: "100% Online", silver: true, gold: true, platinum: true },
            {
              name: "Study at Your Own Pace",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "State Of The Art Delivery Platform",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "Licensed Instructors",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "All Six Courses Required by the State",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "Take up to 12 Months to Complete",
              silver: true,
              gold: true,
              platinum: true,
            },
            {
              name: "Over 100,000 Students Served",
              silver: true,
              gold: true,
              platinum: true,
            },
          ],
        },
        {
          category: "Course Practice & State Exam Prep",
          features: [
            {
              name: "Extensive Exam Prep",
              silver: false,
              gold: true,
              platinum: true,
            },
            {
              name: "Master Math Tutorial",
              silver: false,
              gold: false,
              platinum: true,
            },
          ],
        },
        {
          category: "Career Development & License Renewal",
          features: [
            {
              name: "Pass the State Exam the First Time or We pay for the Second Attempt",
              silver: false,
              gold: false,
              platinum: true,
            },
          ],
        },
      ],
      guide: null,
      individualCourses: null,
    },

    // ── Continuing Education ──────────────────────────────
    ce: {
      packages: [
        {
          id: 321,
          name: "30 Hour Oregon Renewal-Contemporary Trends, Modern Marketing, Finance and Investing, LARRC",
          description:
            "This package contains everything required by the Oregon Real Estate Agency for real estate brokers and principal brokers renewing their licenses.",
          price: "79.95",
          hours: 30,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/or-ce-trends-marketing-larrc",

          // Centralized Details Page Data
          aboutText:
            "Satisfy your complete 30-hour Oregon continuing education requirement in one streamlined program. This curriculum integrates the mandatory Law and Rule Required Course (LARRC) with modern marketing, structural finance models, and market trend tracking metrics.",
          whatsIncluded: [
            "3-Hour Mandatory Oregon Law and Rule Course (LARRC) Core",
            "In-Depth Contemporary Real Estate Market Trend Electives",
            "Modern Marketing Operational Strategy and Advertising Limits",
            "Real Estate Financing Structures and Investment Underwriting",
            "Direct Credit Submission Processing to the Oregon Agency",
          ],
          coursesIncluded: [
            {
              id: 4401,
              title: "Oregon Law and Rule Required Course (LARRC) (3 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4402,
              title: "Modern Marketing & Contemporary Trends (18 Hrs)",
              image:
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4403,
              title: "Real Estate Finance & Asset Investing (9 Hrs)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 322,
          name: "30-Hour Oregon Renewal-Short Sales, Marketing, Contemporary Trends plus LARRC",
          description:
            "This package contains everything required by the Oregon Real Estate Agency for real estate brokers and principal brokers renewing their licenses.",
          price: "79.95",
          hours: 30,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/or-ce-short-sales-marketing-larrc",

          // Centralized Details Page Data
          aboutText:
            "Perfect for agents operating in shifting markets. Along with the required LARRC module, this pack targets distressed property transactions, short sale contract parameters, and complaint-free marketing workflows.",
          whatsIncluded: [
            "3-Hour Mandatory Oregon Law and Rule Course (LARRC) Core",
            "Short Sales and Foreclosure Transaction Protections",
            "Client Representation and Listing Marketing Frameworks",
            "100% Online Self-Paced Navigation Interface layout",
            "Automated Institutional Digital Course Certificate",
          ],
          coursesIncluded: [
            {
              id: 4501,
              title: "Oregon Law and Rule Required Course (LARRC) (3 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4502,
              title: "Short Sales, Foreclosures & Distressed Property (15 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4503,
              title: "Contemporary Marketing Compliance Metrics (12 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 323,
          name: "30-Hour Oregon Renewal contains, Finance and Investing, Short Sales, Contemporary Trends, LARRC",
          description:
            "This package contains everything required by the Oregon Real Estate Agency for real estate brokers and principal brokers renewing their licenses.",
          price: "79.95",
          hours: 30,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/or-ce-finance-short-sales-larrc",

          // Centralized Details Page Data
          aboutText:
            "An investment-heavy continuing education option. This package helps you build professional valuation expertise across short sale inventories, mortgage underwriting channels, and market data tracking systems.",
          whatsIncluded: [
            "3-Hour Mandatory Oregon Law and Rule Course (LARRC) Core",
            "Real Estate Financial Modeling & Capital Flow Controls",
            "Short Sale Mitigation & Lender Negotiation Processes",
            "Full 12 Months Unrestricted Student Portal Access",
            "Direct Credit Reporting to the Oregon Licensing Database",
          ],
          coursesIncluded: [
            {
              id: 4601,
              title: "Oregon Law and Rule Required Course (LARRC) (3 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4602,
              title: "Real Estate Finance & Investment Underwriting (15 Hrs)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4603,
              title: "Short Sales and Asset Liquidation Vectors (12 Hrs)",
              image:
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 324,
          name: "30-Hour Oregon Renewal contains, Short Sales, Modern Marketing, Finance and Investing, LARRC",
          description:
            "This package contains everything required by the Oregon Real Estate Agency for real estate brokers and principal brokers renewing their licenses.",
          price: "79.95",
          hours: 30,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/or-ce-short-sales-marketing-finance-larrc",

          // Centralized Details Page Data
          aboutText:
            "A balanced CE package combining contract law, digital advertising systems, and specialty transactions. Protect your practice against paperwork errors while sharpening your business generation pipelines.",
          whatsIncluded: [
            "3-Hour Mandatory Oregon Law and Rule Course (LARRC) Core",
            "Digital Lead Management & Consumer Privacy Regulations",
            "Short Sale Disclosures & Asset Purchase Protections",
            "Interactive Knowledge Checks and Sandbox Review Testing",
            "Direct Integration with Oregon Real Estate Agency Registry",
          ],
          coursesIncluded: [
            {
              id: 4701,
              title: "Oregon Law and Rule Required Course (LARRC) (3 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4702,
              title: "Modern Marketing & Distressed Inventory Actions (15 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4703,
              title: "Real Estate Investment and Loan Structures (12 Hrs)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 325,
          name: "30-Hour Oregon Renewal contains, Finance and Investing, Short Sales, Contemporary Trends, Effective Contracts, Listing Agreemnets, LARRC",
          description:
            "This package contains everything required by the Oregon Real Estate Agency for real estate brokers and principal brokers renewing their licenses.",
          price: "79.95",
          hours: 30,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/or-ce-comprehensive-contracts-pack",

          // Centralized Details Page Data
          aboutText:
            "This detailed 30-hour course focuses closely on risk mitigation inside contract clauses. Review addenda construction, listing contract setups, escrow timelines, and Oregon regulatory revisions.",
          whatsIncluded: [
            "3-Hour Mandatory Oregon Law and Rule Course (LARRC) Core",
            "Advanced Purchase Contracts & Listing Agreement Forms",
            "Real Estate Financing Contingencies & Short Sale Disclosures",
            "100% Mobile Responsive Interface Workspace layouts",
            "Priority Instructor Assistance Response Queue",
          ],
          coursesIncluded: [
            {
              id: 4801,
              title: "Oregon Law and Rule Required Course (LARRC) (3 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4802,
              title: "Contract Enforcement & Listing Form Mechanics (15 Hrs)",
              image:
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4803,
              title: "Finance, Short Sales & Real-World Trend Metrics (12 Hrs)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
        {
          id: 326,
          name: "30-Hour Oregon Renewal contains, Modern Marketing, Finance and Investing, Risk Mgt, Effective Contracts, Common Mistakes, LARRC",
          description:
            "This package contains everything required by the Oregon Real Estate Agency for real estate brokers and principal brokers renewing their licenses.",
          price: "79.95",
          hours: 30,
          featured: false,
          badge: null,
          badgeClass: "",
          link: "/courses/or-ce-risk-management-mistakes-pack",

          // Centralized Details Page Data
          aboutText:
            "An excellent risk reduction track analyzing the most frequent disclosure errors and license violations flagged by auditors. Protect your license, master escrow tracking, and keep your marketing compliant.",
          whatsIncluded: [
            "3-Hour Mandatory Oregon Law and Rule Course (LARRC) Core",
            "Broker Risk Mitigation & Common Paperwork Violations Review",
            "Purchase Agreements, Title Tracking, and Contract Disputes",
            "Self-Paced Dashboard Navigation Platform Access",
            "Direct Certified Electronic Completion Registry Logs",
          ],
          coursesIncluded: [
            {
              id: 4901,
              title: "Oregon Law and Rule Required Course (LARRC) (3 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4902,
              title: "Brokerage Risk Management & Audit Violations (15 Hrs)",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            },
            {
              id: 4903,
              title:
                "Effective Contracts, Finance Systems & Marketing Rules (12 Hrs)",
              image:
                "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
            },
          ],
        },
      ],
      featureGroups: null,
      guide: null,
      individualCourses: {
        title: "Oregon CE Single Courses",
        courses: [
          {
            id: 331,
            title: "Oregon Law and Rule Required Course",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 3,
            price: "19.95",
            tag: "MANDATORY CORE",
            tagClass: "tag-even",
            link: "/courses/or-single-larrc",

            // Centralized Details Page Data
            aboutText:
              "The mandatory 3-hour Law and Rule Required Course (LARRC) that all active Oregon brokers and principal brokers must complete every renewal cycle. Covers recent OREA rule adjustments, statutory revisions, and regulatory standards.",
            whatsIncluded: [
              "3 Official OREA Approved Core Required CE Hours",
              "Latest Oregon Legislative Changes and Disclosure Forms",
              "Interactive Self-Test Diagnostic Review Framework",
              "Immediate Electronic Credit Reporting to the Agency",
            ],
            coursesIncluded: [
              {
                id: 5001,
                title: "Oregon Law and Rule Required Course (LARRC)",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 332,
            title: "CE Real Estate Finance and Investing",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 9,
            price: "39.95",
            tag: "Even",
            tagClass: "tag-even",
            link: "/courses/or-single-finance-investing",

            // Centralized Details Page Data
            aboutText:
              "Dive deep into mortgage markets, investment underwriting matrices, tax rules, and valuation options. Build your proficiency in analyzing cash flows for residential and investment portfolios.",
            whatsIncluded: [
              "9 Approved Continuing Education Elective Credit Hours",
              "Investment Property Analysis & Loan Calculation Blueprints",
              "100% Mobile Friendly Dashboard System Layout",
              "Instant Electronic Certificate Generation",
            ],
            coursesIncluded: [
              {
                id: 5002,
                title: "Real Estate Financing Frameworks & Investment Tracking",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 333,
            title: "CE Contemporary Trends In Real Estate",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 9,
            price: "39.95",
            tag: null,
            tagClass: "",
            link: "/courses/or-single-contemporary-trends",

            // Centralized Details Page Data
            aboutText:
              "Examine macro trends influencing the modern real estate market. Track shifting consumer behavior patterns, prop-tech tools, zoning updates, and sustainable design standards.",
            whatsIncluded: [
              "9 Approved Continuing Education Elective Credit Hours",
              "Market Analytics Data Interpretation Instruction Modules",
              "Unlimited Practice Quiz Retakes in a Safe Environment",
              "Full 12-Month Access Window on Mobile and Desktop",
            ],
            coursesIncluded: [
              {
                id: 5003,
                title: "Contemporary Market Forces & Technology Disruption",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
          {
            id: 334,
            title: "CE Modern Marketing in Real Estate",
            image:
              "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
            hours: 9,
            price: "39.95",
            tag: null,
            tagClass: "",
            link: "/courses/or-single-modern-marketing",

            // Centralized Details Page Data
            aboutText:
              "Build out effective digital lead generation funnels while strictly following Oregon state advertising guidelines. Covers compliance constraints across social media promotions, team branding, and digital data privacy.",
            whatsIncluded: [
              "9 Approved Continuing Education Elective Credit Hours",
              "Digital Fair Housing Compliance Guidelines for Advertising",
              "Lead Acquisition Optimization Strategies and Checklists",
              "Direct Access to Licensed Course Instructors Support Lane",
            ],
            coursesIncluded: [
              {
                id: 5004,
                title: "Modern Advertising Rules & Lead Automation Compliance",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop",
              },
            ],
          },
        ],
      },
    },
  },
};
