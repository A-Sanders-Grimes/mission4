import { remoteBuildsListSchema } from "../schemas/buildSchema";

const BASE_URL =
  import.meta.env.VITE_API_URL || "https://jsonplaceholder.typicode.com";

const SEED_CAR_BUILDS = [
  {
    title: "2023 Honda Civic Type R FL5 [track-spec]",
    body: "Ohlins Road & Track coilovers, Michelin Pilot Sport Cup 2 tires, upgraded intercooler — Builder: alex.chen@garage.io",
  },
  {
    title: "2020 Toyota GR Supra 3.0 [time-attack]",
    body: "Custom downpipe, ECUTek stage 2 tune, AP Racing big brake kit, carbon rear wing — Builder: maya.lin@garage.io",
  },
  {
    title: "2018 Mazda MX-5 Miata ND [stock-daily]",
    body: "Flyin Miata sway bars, Goodwin Racing exhaust, Konig Hypergram 17x8 wheels — Builder: sam.ortiz@garage.io",
  },
  {
    title: "2022 Porsche 718 Cayman GT4 [track-spec]",
    body: "Camber plates, Dundon street headers, track alignment and brake fluid flush — Builder: liam.vance@garage.io",
  },
  {
    title: "2019 Subaru WRX STI [track-spec]",
    body: "IAG air-oil separator, Killer B oil pickup, Fortune Auto 500 coilovers — Builder: nora.kerr@garage.io",
  },
  {
    title: "2021 BMW M2 Competition [time-attack]",
    body: "Crank hub upgrade, MCS 2-way dampers, square 18-inch forged track setup — Builder: devon.park@garage.io",
  },
];

export async function fetchBuildEntries({ simulateCorrupt = false } = {}) {
  const response = await fetch(`${BASE_URL}/posts?_limit=6`);

  if (!response.ok) {
    throw new Error(`Could not load garage builds (HTTP ${response.status})`);
  }

  let json = await response.json();

  if (simulateCorrupt) {
    json = [{ id: "invalid-id", userId: null, title: 42, body: false }];
  }

  const parsed = remoteBuildsListSchema.safeParse(json);

  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message || "Unexpected payload format";
    throw new Error(`API response failed Zod validation: ${firstIssue}`);
  }

  return parsed.data.map((item, index) => {
    const preset = SEED_CAR_BUILDS[index % SEED_CAR_BUILDS.length];
    return {
      id: item.id,
      userId: item.userId,
      title: preset.title,
      body: preset.body,
    };
  });
}

export async function createBuildEntry(buildData) {
  const response = await fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: `${buildData.modelYear} ${buildData.carModel} [${buildData.specPackage}]`,
      body: `${buildData.modNotes} — Builder: ${buildData.ownerEmail}`,
      userId: 1,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to save car build (HTTP ${response.status})`);
  }

  const created = await response.json();

  return {
    id: created.id ?? Date.now(),
    userId: created.userId ?? 1,
    title:
      created.title ||
      `${buildData.modelYear} ${buildData.carModel} [${buildData.specPackage}]`,
    body:
      created.body ||
      `${buildData.modNotes} — Builder: ${buildData.ownerEmail}`,
  };
}