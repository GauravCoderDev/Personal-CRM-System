import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'data.json');

// Helper to get relative date strings YYYY-MM-DD
const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
};

const daysAhead = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().split('T')[0];
};

const getSeedData = () => {
  const contacts = [
    {
      id: "con-1",
      name: "Priya Sharma",
      email: "priya.sharma@jio.com",
      phone: "+91 98123 45678",
      company: "Jio Platforms",
      role: "Lead Product Manager",
      category: "Professional",
      status: "Active",
      tags: ["Tech", "Product", "Mentor", "Telecom"],
      lastContacted: daysAgo(10),
      followUpInterval: "Monthly",
      nextFollowUp: daysAhead(20),
      linkedIn: "https://linkedin.com/in/priya-sharma-jio",
      twitter: "https://twitter.com/priyas_pm",
      github: "https://github.com/priyas-dev",
      notes: "Met Priya at the Bengaluru Tech Summit. Extremely knowledgeable in telecommunications and scaling digital products. Willing to mentor on product strategy.",
      createdAt: daysAgo(50) + "T10:00:00.000Z"
    },
    {
      id: "con-2",
      name: "Aarav Mehta",
      email: "aarav.mehta@razorpay.com",
      phone: "+91 98765 43210",
      company: "Razorpay",
      role: "Senior Software Engineer",
      category: "Professional",
      status: "Hot",
      tags: ["Engineering", "AI", "Algorithms", "Payments"],
      lastContacted: daysAgo(12),
      followUpInterval: "Weekly",
      nextFollowUp: daysAgo(5), // Overdue by 5 days
      linkedIn: "https://linkedin.com/in/aarav-mehta-razorpay",
      twitter: "https://twitter.com/aarav_codes",
      github: "https://github.com/aarav-razor",
      notes: "Discussing payment gateway architectures. Super helpful resource for infrastructure questions. Need to catch up about Razorpay engineering opportunities.",
      createdAt: daysAgo(40) + "T11:20:00.000Z"
    },
    {
      id: "con-3",
      name: "Dr. Amit Prasad",
      email: "aprasad@iitb.ac.in",
      phone: "+91 94321 09876",
      company: "IIT Bombay",
      role: "Professor of Computer Science",
      category: "Mentor",
      status: "Active",
      tags: ["Research", "Academia", "AI", "Neural Networks"],
      lastContacted: daysAgo(95),
      followUpInterval: "Quarterly",
      nextFollowUp: daysAgo(5), // Overdue by 5 days
      linkedIn: "https://linkedin.com/in/amit-prasad-iitb",
      twitter: "https://twitter.com/amitprasad",
      github: "https://github.com/aprasad-iit",
      notes: "Academic research advisor. Incredible insights on Graph Neural Networks. Reach out with the latest project progress draft.",
      createdAt: daysAgo(120) + "T09:15:00.000Z"
    },
    {
      id: "con-4",
      name: "Ananya Iyer",
      email: "ananya.iyer@flipkart.com",
      phone: "+91 99012 34567",
      company: "Flipkart",
      role: "UX Designer",
      category: "Friend",
      status: "Hot",
      tags: ["Design", "Figma", "College", "UI-UX"],
      lastContacted: daysAgo(2),
      followUpInterval: "Weekly",
      nextFollowUp: daysAhead(5),
      linkedIn: "https://linkedin.com/in/ananya-iyer-design",
      twitter: "https://twitter.com/ananya_design",
      github: "https://github.com/ananya-iyer",
      notes: "College classmate and close friend. Working at Flipkart in Bengaluru. Talked about doing a weekend road trip to Nandi Hills.",
      createdAt: daysAgo(30) + "T14:40:00.000Z"
    },
    {
      id: "con-5",
      name: "Chacha Rajesh",
      email: "rajesh.b@gmail.com",
      phone: "+91 96543 21098",
      company: "Retired",
      role: "Former Architect",
      category: "Family",
      status: "Active",
      tags: ["Family", "Holidays", "Architecture"],
      lastContacted: daysAgo(35),
      followUpInterval: "Monthly",
      nextFollowUp: daysAgo(5), // Overdue by 5 days
      linkedIn: "",
      twitter: "",
      github: "",
      notes: "Lives in Mysuru. Always has interesting perspectives on structural designs. Enjoys gardening and historic palace architecture.",
      createdAt: daysAgo(60) + "T16:00:00.000Z"
    },
    {
      id: "con-6",
      name: "Chanakya Pandit",
      email: "chanakya@philosophy.in",
      phone: "+91 91112 22222",
      company: "Indic Council",
      role: "Philosopher & Author",
      category: "Acquaintance",
      status: "Cold",
      tags: ["Philosophy", "Niti", "Reading"],
      lastContacted: daysAgo(40),
      followUpInterval: "None",
      nextFollowUp: null,
      linkedIn: "",
      twitter: "",
      github: "",
      notes: "Interested in ancient statecraft and reflection. Suggested reading 'Arthashastra'. Met briefly at a local book club.",
      createdAt: daysAgo(45) + "T18:00:00.000Z"
    }
  ];

  const interactions = [
    {
      id: "int-1",
      contactId: "con-1",
      type: "Meeting",
      date: daysAgo(40),
      summary: "Tech Summit Bengaluru Coffee",
      notes: "Met for coffee at Third Wave. Priya shared details about Jio's upcoming 5G cloud APIs and recommended reading about edge computing."
    },
    {
      id: "int-2",
      contactId: "con-1",
      type: "Email",
      date: daysAgo(10),
      summary: "Followup and Resume feedback",
      notes: "Sent resume for general feedback. Priya replied with valuable tips on structuring engineering contributions."
    },
    {
      id: "int-3",
      contactId: "con-2",
      type: "Message",
      date: daysAgo(12),
      summary: "Chat about payment caching APIs",
      notes: "Exchanged WhatsApp messages about caching policies in high-throughput ledger databases. Aarav suggested reading the Razorpay engineering blog."
    },
    {
      id: "int-4",
      contactId: "con-3",
      type: "Meeting",
      date: daysAgo(95),
      summary: "IIT Bombay Advisory Session",
      notes: "Academic review of research progress. Discussed applying neural nets to local public transit logistics. Dr. Prasad suggested drafting a research paper."
    },
    {
      id: "int-5",
      contactId: "con-4",
      type: "Call",
      date: daysAgo(2),
      summary: "Catchup call & Weekend Plans",
      notes: "Called to catch up on her new Flipkart design system project. Discussed road trip plans to Nandi Hills."
    },
    {
      id: "int-6",
      contactId: "con-5",
      type: "Call",
      date: daysAgo(35),
      summary: "Chacha Birthday Call",
      notes: "Wished him a happy birthday. Talked about his recent tour of the Mysuru Palace gardens."
    }
  ];

  return { contacts, interactions };
};

export function readDB() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      const data = getSeedData();
      writeDB(data);
      return data;
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error("Error reading database file:", err);
    return getSeedData();
  }
}

export function writeDB(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error("Error writing database file:", err);
  }
}
