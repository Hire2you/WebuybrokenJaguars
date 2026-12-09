export type LocationTown = {
  name: string;
  slug: string;
  published: boolean;
};

export type LocationCounty = {
  name: string;
  slug: string;
  title: string;
  description: string;
  areaServed: string[];
  towns: LocationTown[];
};

function town(name: string, slug?: string): LocationTown {
  return {
    name,
    slug: slug ?? name.toLowerCase().replace(/[']/g, "").replace(/\s+/g, "-"),
    published: false,
  };
}

/**
 * County hubs live at /{county.slug}.
 * Town pages sit underneath at /{county.slug}/{town.slug}.
 */
export const COUNTIES: LocationCounty[] = [
  { name: "Cambridgeshire", slug: "sell-my-broken-jaguar-cambridgeshire", title: "Sell My Broken Jaguar in Cambridgeshire", description: "Faulty and non-running Jaguars bought across Cambridgeshire, including Cambridge, Ely, Huntingdon, St Neots and the Fens, with free collection.", areaServed: ["Cambridgeshire", "Cambridge", "Ely", "Huntingdon", "St Neots", "Wisbech", "March"], towns: [] },
  { name: "Oxfordshire", slug: "sell-my-broken-jaguar-oxfordshire", title: "Sell My Broken Jaguar in Oxfordshire", description: "Broken and non-running Jaguars bought across Oxfordshire, including Oxford, Banbury, Bicester, Witney and Abingdon, with free collection.", areaServed: ["Oxfordshire", "Oxford", "Banbury", "Bicester", "Witney", "Abingdon", "Didcot"], towns: [] },
  { name: "Suffolk", slug: "sell-my-broken-jaguar-suffolk", title: "Sell My Broken Jaguar in Suffolk", description: "Broken, damaged and non-running Jaguars bought across Suffolk, including Ipswich, Bury St Edmunds and Lowestoft, with free collection.", areaServed: ["Suffolk", "Ipswich", "Bury St Edmunds", "Lowestoft", "Felixstowe", "Sudbury"], towns: [] },
  { name: "Buckinghamshire", slug: "sell-my-broken-jaguar-buckinghamshire", title: "Sell My Broken Jaguar in Buckinghamshire", description: "Non-running and faulty Jaguars bought across Buckinghamshire, including High Wycombe, Aylesbury and Milton Keynes, with free collection.", areaServed: ["Buckinghamshire", "High Wycombe", "Aylesbury", "Milton Keynes"], towns: [] },
  { name: "Hertfordshire", slug: "sell-my-broken-jaguar-hertfordshire", title: "Sell My Broken Jaguar in Hertfordshire", description: "Broken and damaged Jaguars bought across Hertfordshire with free collection, including Watford, St Albans and Stevenage.", areaServed: ["Hertfordshire", "Watford", "St Albans", "Hemel Hempstead", "Stevenage"], towns: [] },
  { name: "Berkshire", slug: "sell-my-broken-jaguar-berkshire", title: "Sell My Broken Jaguar in Berkshire", description: "Faulty and non-running Jaguars bought across Berkshire, with free collection in Reading, Slough, Newbury and surrounding towns.", areaServed: ["Berkshire", "Reading", "Slough", "Newbury", "Bracknell"], towns: [] },
  { name: "Hampshire", slug: "sell-my-broken-jaguar-hampshire", title: "Sell My Broken Jaguar in Hampshire", description: "Broken Jaguars bought across mainland Hampshire, including Southampton and Portsmouth, with free collection.", areaServed: ["Hampshire", "Southampton", "Portsmouth", "Winchester", "Basingstoke"], towns: [] },
  { name: "West Sussex", slug: "sell-my-broken-jaguar-west-sussex", title: "Sell My Broken Jaguar in West Sussex", description: "Broken and non-running Jaguars bought across West Sussex, with free collection and bank-transfer payment on collection.", areaServed: ["West Sussex", "Crawley", "Horsham", "Worthing", "Chichester"], towns: [] },
  {
    name: "Kent",
    slug: "sell-my-broken-jaguar-kent",
    title: "Sell My Broken Jaguar in Kent",
    description:
      "Broken, damaged and non-running Jaguars bought across Kent, any model. Priced on the whole car, not scrap weight. Free collection, same-day payment, no V5C.",
    areaServed: ["Kent", "Medway", "Mainland UK"],
    towns: [
      town("Ashford"),
      town("Broadstairs"),
      town("Canterbury"),
      town("Chatham"),
      town("Dartford"),
      town("Deal"),
      town("Dover"),
      town("Faversham"),
      town("Folkestone"),
      town("Gillingham"),
      town("Gravesend"),
      town("Herne Bay"),
      { name: "Maidstone", slug: "maidstone", published: true },
      town("Margate"),
      {
        name: "Medway",
        slug: "medway",
        published: true,
      },
      town("Ramsgate"),
      town("Rochester"),
      town("Sevenoaks"),
      town("Sittingbourne"),
      town("Tonbridge"),
      town("Tunbridge Wells"),
      town("Whitstable"),
    ],
  },
  {
    name: "Essex",
    slug: "sell-my-broken-jaguar-essex",
    title: "Sell My Broken Jaguar in Essex",
    description:
      "Broken, damaged, non-running and write-off Jaguars bought across Essex. Priced on the whole car by Jaguar specialists, with free collection on our own recovery and same-day payment.",
    areaServed: ["Essex", "Medway", "Mainland UK"],
    towns: [
      town("Basildon"),
      town("Billericay"),
      town("Braintree"),
      { name: "Brentwood", slug: "brentwood", published: true },
      town("Canvey Island"),
      town("Chelmsford"),
      town("Clacton-on-Sea"),
      town("Colchester"),
      town("Epping"),
      town("Grays"),
      town("Great Dunmow"),
      town("Halstead"),
      town("Harlow"),
      town("Harwich"),
      town("Ingatestone"),
      town("Leigh-on-Sea"),
      town("Maldon"),
      town("Manningtree"),
      town("Rayleigh"),
      town("Rochford"),
      town("Saffron Walden"),
      town("Southend-on-Sea"),
      town("Stanford-le-Hope"),
      town("Thaxted"),
      town("Tilbury"),
      town("Walton-on-the-Naze"),
      town("Westcliff-on-Sea"),
      town("Wickford"),
      town("Witham"),
    ],
  },
  {
    name: "East Sussex",
    slug: "sell-my-broken-jaguar-east-sussex",
    title: "Sell My Broken Jaguar in East Sussex",
    description:
      "Broken, damaged and non-running Jaguars bought across East Sussex by Jaguar specialists, not a scrap yard. Free collection on our own recovery from Brighton to the Weald, same-day payment.",
    areaServed: [
      "East Sussex",
      "Brighton and Hove",
      "Hastings",
      "Eastbourne",
      "Lewes",
      "Bexhill",
      "Newhaven",
      "Seaford",
      "Rye",
      "Battle",
      "Uckfield",
      "Crowborough",
      "Heathfield",
      "Hailsham",
      "Kent",
      "Mainland UK",
    ],
    towns: [
      town("Battle"),
      town("Bexhill"),
      town("Brighton and Hove"),
      town("Crowborough"),
      town("Eastbourne"),
      town("Forest Row"),
      town("Hailsham"),
      town("Hastings"),
      town("Heathfield"),
      town("Lewes"),
      town("Mayfield"),
      town("Newhaven"),
      town("Peacehaven"),
      town("Rye"),
      town("Seaford"),
      town("St Leonards"),
      town("Ticehurst"),
      town("Uckfield"),
      town("Wadhurst"),
      town("Winchelsea"),
    ],
  },
  {
    name: "South London",
    slug: "sell-my-broken-jaguar-south-london",
    title: "Sell My Broken Jaguar in South London",
    description:
      "Broken, damaged, non-running and ULEZ-caught Jaguars bought across South London. Priced on the whole car by Jaguar specialists. Free collection on our own recovery, same-day payment.",
    areaServed: [
      "Bexley",
      "Bromley",
      "Croydon",
      "Greenwich",
      "Kingston upon Thames",
      "Lambeth",
      "Lewisham",
      "Merton",
      "Richmond upon Thames",
      "Southwark",
      "Sutton",
      "Wandsworth",
    ],
    towns: [
      town("Bexley"),
      town("Bromley"),
      { name: "Croydon", slug: "croydon", published: true },
      town("Greenwich"),
      town("Kingston upon Thames"),
      town("Lambeth"),
      town("Lewisham"),
      town("Merton"),
      town("Richmond upon Thames"),
      town("Southwark"),
      town("Sutton"),
      town("Wandsworth"),
    ],
  },
  {
    name: "Surrey",
    slug: "sell-my-broken-jaguar-surrey",
    title: "Sell My Broken Jaguar in Surrey",
    description:
      "Broken, damaged and non-running Jaguars bought across Surrey by Jaguar specialists, not a scrap buyer. Faults named rather than priced as weight. Free collection on our own recovery, same-day payment.",
    areaServed: [
      "Surrey",
      "Staines-upon-Thames",
      "Egham",
      "Virginia Water",
      "Chertsey",
      "Addlestone",
      "Weybridge",
      "Walton-on-Thames",
      "Sunbury",
      "Shepperton",
      "Woking",
      "Guildford",
      "Godalming",
      "Haslemere",
      "Farnham",
      "Epsom",
      "Esher",
      "Leatherhead",
      "Cobham",
      "Reigate",
      "Redhill",
      "Dorking",
      "Camberley",
    ],
    towns: [
      town("Staines-upon-Thames"),
      town("Egham"),
      town("Virginia Water"),
      town("Chertsey"),
      town("Addlestone"),
      town("Weybridge"),
      town("Walton-on-Thames"),
      town("Sunbury"),
      town("Shepperton"),
      town("East Molesey"),
      town("West Molesey"),
      town("Woking"),
      town("West Byfleet"),
      town("Guildford"),
      town("Godalming"),
      town("Haslemere"),
      town("Cranleigh"),
      town("Farnham"),
      town("Ripley"),
      town("Epsom"),
      town("Ewell"),
      town("Ashtead"),
      town("Leatherhead"),
      town("Banstead"),
      town("Cobham"),
      town("Esher"),
      town("Oxshott"),
      town("Bookham"),
      town("Reigate"),
      town("Redhill"),
      town("Dorking"),
      town("Horley"),
      town("Caterham"),
      town("Oxted"),
      town("Godstone"),
      town("Warlingham"),
      town("Bletchingley"),
      town("Lingfield"),
      town("Camberley"),
      town("Frimley"),
      town("Bagshot"),
      town("Lightwater"),
      town("Windlesham"),
      town("Chobham"),
    ],
  },
];

export function getCountyBySlug(slug: string): LocationCounty | undefined {
  return COUNTIES.find((county) => county.slug === slug);
}

export function getCountyPath(county: LocationCounty): string {
  return `/${county.slug}`;
}

export function getTownBySlug(
  county: LocationCounty,
  slug: string,
): LocationTown | undefined {
  return county.towns.find((locationTown) => locationTown.slug === slug);
}

export function getTownPath(
  county: LocationCounty,
  locationTown: LocationTown,
): string {
  return `/${county.slug}/${locationTown.slug}`;
}

export function getPublishedTowns(county: LocationCounty): LocationTown[] {
  return county.towns.filter((locationTown) => locationTown.published);
}

export function getAllPublishedLocationPaths(): string[] {
  return COUNTIES.flatMap((county) => [
    getCountyPath(county),
    ...getPublishedTowns(county).map((locationTown) =>
      getTownPath(county, locationTown),
    ),
  ]);
}
