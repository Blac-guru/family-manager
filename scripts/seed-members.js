/* Seed members to Firestore using firebase-admin.
 * Usage: node scripts/seed-members.js
 * Requires env vars: FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY
 * Private key may contain literal \n sequences; they will be unescaped.
 */

const fs = require("fs");
const path = require("path");
const { initializeApp, cert, getApps } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

function loadServiceAccountFromEnv() {
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  let privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY;

  if (privateKey && privateKey.includes("\\n")) {
    privateKey = privateKey.replace(/\\n/g, "\n");
  }

  if (projectId && clientEmail && privateKey) {
    return { projectId, clientEmail, privateKey };
  }
  return null;
}

function loadServiceAccountFromFile() {
  const candidateFiles = ["deepsea.json", "firebase-service-account.json"];

  for (const fileName of candidateFiles) {
    const filePath = path.join(process.cwd(), fileName);
    if (!fs.existsSync(filePath)) continue;
    const json = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    return {
      projectId: json.project_id,
      clientEmail: json.client_email,
      privateKey: json.private_key,
    };
  }

  return null;
}

function getFirestoreAdmin() {
  const fromEnv = loadServiceAccountFromEnv();
  const fromFile = fromEnv ? null : loadServiceAccountFromFile();
  const creds = fromEnv || fromFile;

  if (!creds) {
    throw new Error(
      "Missing admin credentials: set env vars or provide deepsea.json",
    );
  }

  const app = getApps().length
    ? getApps()[0]
    : initializeApp({
        credential: cert({
          projectId: creds.projectId,
          clientEmail: creds.clientEmail,
          privateKey: creds.privateKey,
        }),
      });

  return getFirestore(app);
}

// Data ----------------------------------------------------------------------
const familyData = {
  branchA: {
    name: "Branch A - Damar Okoth",
    patriarch: "DAMAR OKOTH",
    spouses: [
      {
        name: "JOSEPH ACHAR",
        children: ["Cleophas Owawa", "Molly Achar"],
      },
      {
        name: "HELLEN OBUYA",
        children: [
          "Abel Obuya",
          "Faith Obuya",
          "Godwin Obuya",
          "Javan Obuya",
          "Awino Obuya",
        ],
      },
      {
        name: "MAREN OSUMBA",
        children: [
          "Jim Osumba",
          "Tay Osumba",
          "Herbert Osumba",
          "Asu Osumba",
          "Mikal Osumba",
          "Anyango Osumba",
          "Orpah Osumba",
        ],
      },
      {
        name: "MARTIN OKOTH",
        children: [
          "Benard Atito",
          "Felix Martin",
          "Gorety Martin",
          "Ronnie Martin",
          "Vero Martin",
          "Edwin Martin",
          "Beatrice Adhiambo",
        ],
      },
      {
        name: "RUTH AKINYI",
        children: [
          "Fidel Sokia",
          "Fisher Sokia",
          "Festus Sokia",
          "Winnie Sokia",
          "Mashage Sokia",
        ],
      },
    ],
  },
  branchB: {
    name: "Branch B - Rebecca Okoth",
    patriarch: "REBECCA OKOTH",
    spouses: [
      {
        name: "GRACE OLIMO",
        children: [
          "Beatrice Olimo",
          "Gladys Olimo",
          "Nancy Olimo",
          "Marbel Olimo",
          "Edwina Olimo",
          "Pheny Olimo",
        ],
      },
      {
        name: "ANNE KOMINO",
        children: ["Emily", "Elijah"],
      },
      {
        name: "PHILIP OKOTH",
        children: [
          "Evance Philip",
          "Hosea Philip",
          "Lucky Philip",
          "Opondo Philip",
        ],
      },
      {
        name: "JEMIMA OKOTH",
        children: ["Bonke Nyayumba"],
      },
      {
        name: "NAOMI OGUTU",
        children: [
          "Gordon Owino",
          "Diana Ogutu",
          "Dorn Ogutu",
          "Edith Ogutu",
          "Brian Ogutu",
        ],
      },
    ],
  },
  branchC: {
    name: "Branch C - Magret Okoth",
    patriarch: "MAGRET OKOTH",
    spouses: [
      {
        name: "JOHN OKOTH",
        children: [
          "Eunice Akoth",
          "Mercy John",
          "Jill Mbeki",
          "Sanko Rashid",
          "Remmy John",
          "Phylis John",
          "Joy John",
          "Baya John",
          "Asly John",
          "Anold John",
        ],
      },
      {
        name: "AMOS OKOTH",
        children: ["Konrad Odhiambo", "Lynn Amos", "Flecha Amos"],
      },
      {
        name: "BOAZ OKOTH",
        children: [
          "Jabez Ochieng",
          "Shaban Boaz",
          "Harrison Okoth Boaz",
          "Rayvance Rolex",
          "Boaz Junior",
          "Steve Owiti",
          "Tillen Owiti",
          "Vallary Owiti",
        ],
      },
    ],
  },
  branchD: {
    name: "Branch D - Dorcas Okoth",
    patriarch: "DORCAS OKOTH",
    spouses: [
      {
        name: "TITUS OKOTH",
        children: [
          "Wilson Lando",
          "Leonard Okech",
          "Richard Ochom",
          "Mahalath",
          "Dorcas",
          "Steve Titus",
          "Elizabeth Titus",
          "Barrack Titus",
          "Susan Titus",
        ],
      },
      {
        name: "JANE ODERO",
        children: ["Faith Odero", "Tony Odero", "Leah Odero", "Anne Odero"],
      },
      {
        name: "DAVID OKOTH",
        children: [
          "James David",
          "Ariana David",
          "Kenya David",
          "Tony David",
          "Last Born David",
        ],
      },
    ],
  },
  branchE: {
    name: "Branch E - Grace Okoth",
    patriarch: "GRACE OKOTH",
    spouses: [
      {
        name: "DENIS OKOTH",
        children: [
          "Movin Akumu",
          "Derick Akumu",
          "Lizz Denis",
          "Marion Denis",
          "Bryton Denis",
        ],
      },
      {
        name: "JEPHTHAH OKOTH",
        children: [
          "Treeza Agwanda",
          "Harrison Kones",
          "Victoria Akech",
          "Tabitha Abib",
          "Sheryl Achieng'",
          "Ellen White",
          "Faiza Jeff",
        ],
      },
      {
        name: "ALICE ACHIENG'",
        children: [
          "Victor Osumba",
          "Devota Osumba",
          "Grace Osumba",
          "Nehemia Osumba",
          "Agnes Osumba",
          "Roselyne Osumba",
          "Frederick Osumba",
          "Barrack Obama",
          "Griffin Osumba",
        ],
      },
      {
        name: "JOEL OKOTH",
        children: [
          "Roselyn Akoth",
          "Grace Awuor",
          "Susana Ngeta",
          "Anthony Joel",
          "Ezekiel Omondi",
          "Mavel Junior",
          "Dalex Ochieng",
          "Harrison Ochieng",
          "Marion Ochieng",
        ],
      },
      {
        name: "GIDEON OKOTH",
        children: [
          "Brenda Gideon",
          "Hunk Harry",
          "Rashid Adnan",
          "Pervine Trent",
        ],
      },
      {
        name: "SARAH ANYANGO",
        children: [
          "Ruth Odida",
          "Evita Odida",
          "Leah Odida",
          "Adah Odida",
          "James Odida",
        ],
      },
    ],
  },
  branchF: {
    name: "Branch F - Florah Okoth",
    patriarch: "FLORAH OKOTH",
    spouses: [
      {
        name: "PRISCAH RANGILI",
        children: ["Wendy Rangili", "Cecil Rangili"],
      },
      {
        name: "JOYCE OCHIENG'",
        children: [
          "Mortis Ochieng'",
          "Peace Ochieng'",
          "Sydney Ochieng'",
          "Joy Ochieng'",
          "Joseph Ochieng'",
        ],
      },
      {
        name: "ZADOCK OKOTH",
        children: [
          "Sydney Aludo",
          "Robert Zadock",
          "Akeyo Zadock",
          "Ominde Zadock",
        ],
      },
    ],
  },
  branchG: {
    name: "Branch G - Elsie Odipo",
    patriarch: "ELSIE ODIPO",
    spouses: [
      {
        name: "RACHEL OBUYA",
        children: ["Allan Obuya", "Carro Obuya"],
      },
    ],
  },
  branchH: {
    name: "Branch H - Min Moi",
    patriarch: "MIN MOI",
    spouses: [
      {
        name: "DANIEL MOI OKOTH",
        children: ["Lorna Hazel Moi", "Harriet Ochieng", "Junior Okoth Moi"],
      },
      {
        name: "EUNICE OSANO",
        children: ["Kerry Osano", "Priscah Unia"],
      },
      {
        name: "LENCER AUMA",
        children: ["Brian", "Shedrick", "Felix", "Florah"],
      },
    ],
  },
};

function parseName(fullName) {
  const parts = fullName.trim().split(/\s+/);
  const lastName = parts[parts.length - 1];
  const firstName = parts.slice(0, -1).join(" ") || lastName;
  return { firstName, lastName };
}

function buildProfile(id, fullName, membershipType, branchName) {
  const { firstName, lastName } = parseName(fullName);
  const safeFirst = firstName.toLowerCase().replace(/[^a-z0-9]+/g, ".");
  const safeLast = lastName.toLowerCase().replace(/[^a-z0-9]+/g, ".");

  return {
    id,
    email: `${safeFirst}.${safeLast}.${id}@family.local`,
    firstName,
    lastName,
    phone: "Not provided",
    dateOfBirth: "1990-01-01",
    membershipType,
    status: "active",
    joinDate: "2024-01-01",
    industry: "Not provided",
    country: "Not provided",
    city: "Not provided",
    bio: `Family member in ${branchName}.`,
  };
}

function buildFamilyMembers(data) {
  const members = [];
  let counter = 1;

  for (const [branchKey, branch] of Object.entries(data)) {
    const patriarchId = `member_${branchKey}_${counter++}`;
    members.push({
      profile: buildProfile(patriarchId, branch.patriarch, "men", branch.name),
    });

    for (const spouse of branch.spouses) {
      const spouseId = `member_${branchKey}_${counter++}`;
      members.push({
        profile: buildProfile(spouseId, spouse.name, "women", branch.name),
      });

      for (const childName of spouse.children) {
        const childId = `member_${branchKey}_${counter++}`;
        members.push({
          profile: buildProfile(childId, childName, "children", branch.name),
        });
      }
    }
  }

  return members;
}

const directoryMembers = buildFamilyMembers(familyData);

function asMember(entry) {
  return {
    profile: entry.profile,
    contributions: [],
    insurance: {
      memberId: entry.profile.id,
      covers: [],
      totalPremium: 0,
      renewalDate: entry.profile.joinDate || new Date().toISOString(),
    },
    perks: [],
    responsibilities: [],
  };
}

async function main() {
  const db = getFirestoreAdmin();
  const membersToSeed = directoryMembers.map(asMember);

  let seeded = 0;
  let skipped = 0;

  for (const member of membersToSeed) {
    const ref = db.collection("members").doc(member.profile.id);
    const existing = await ref.get();
    if (existing.exists) {
      skipped += 1;
      continue;
    }
    await ref.set(member);
    seeded += 1;
  }

  console.log(`Seed complete: seeded=${seeded}, skipped=${skipped}`);
}

main().catch((err) => {
  console.error("Seed failed", err);
  process.exit(1);
});
