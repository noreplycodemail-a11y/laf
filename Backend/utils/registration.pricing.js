// Backend must always recompute price — never trust frontend

export const pricingTable = {
  registration: {
    laa_members: { early: 0, late: 500 },
    supporting_organisation: { early: 2000, late: 3000 },
    other_architects: { early: 3000, late: 4000 },
    students: { early: 5, late: 200 },
  },
  registration_plus_stay: {
    govt_sponsored_architects: {
      package_a: { early: 10000, late: 12000 },
      package_b: { early: 10000, late: 12000 },
      package_c: { early: 17500, late: 20000 },
      package_d: { early: 17500, late: 20000 },
      package_e: { early: 5, late: 5 },
    },
    architects: {
      package_a: { early: 3000, late: 4000 },
      package_b: { early: 3000, late: 4000 },
      package_c: { early: 5500, late: 6500 },
      package_d: { early: 5500, late: 6500 },
      package_e: { early: 5, late: 5 },
    },
    accompanying_partner_spouse: {
      package_a: { early: 3500, late: 4500 },
      package_b: { early: 3500, late: 4500 },
      package_c: { early: 6000, late: 7000 },
      package_d: { early: 6000, late: 7000 },
      package_e: { early: 5, late: 5 },
    },
    accompanying_child_under_10: {
      package_a: { early: 2000, late: 2000 },
      package_b: { early: 2000, late: 2000 },
      package_c: { early: 3000, late: 3000 },
      package_d: { early: 3000, late: 3000 },
      package_e: { early: 5, late: 5 },
    },
    accompanying_child_over_10: {
      package_a: { early: 3000, late: 3000 },
      package_b: { early: 3000, late: 3000 },
      package_c: { early: 4500, late: 4500 },
      package_d: { early: 4500, late: 4500 },
      package_e: { early: 5, late: 5 },
    },
  },
};

const addGst = (base) => (base === 0 ? 0 : base + Math.round(base * 0.18));

/**
 * Returns final GST-included price (number) or null if combination invalid
 */
export function calculatePrice({
  registration_type,
  membership_type,
  non_laa_sub_type,
  stay_category,
  package: pkg,
  pricing_type,
}) {
  if (
    !["registration", "registration_plus_stay"].includes(registration_type) ||
    !["early_bird", "standard"].includes(pricing_type)
  ) {
    return null;
  }
  const tier = pricing_type === "early_bird" ? "early" : "late";

  if (registration_type === "registration") {
    if (!membership_type) return null;
    const key =
      membership_type === "non_laa_members"
        ? non_laa_sub_type
        : membership_type;
    const entry = pricingTable.registration[key];
    if (!entry) return null;
    return addGst(entry[tier]);
  }

  if (registration_type === "registration_plus_stay") {
    if (
      !["laa_members", "non_laa_members"].includes(membership_type) ||
      !pkg
    ) {
      return null;
    }

    const categories = Array.isArray(stay_category)
      ? stay_category
      : stay_category
        ? [stay_category]
        : [];
    if (!categories.length || new Set(categories).size !== categories.length) {
      return null;
    }

    const packagePrices = categories.map(
      (category) =>
        pricingTable.registration_plus_stay[category]?.[pkg]?.[tier]
    );
    if (packagePrices.some((price) => price === undefined)) return null;

    const stayTotal = packagePrices.reduce((total, price) => total + price, 0);
    const registrationKey =
      membership_type === "non_laa_members" ? non_laa_sub_type : membership_type;
    const registrationPrice =
      membership_type === "non_laa_members"
        ? pricingTable.registration[registrationKey]?.[tier]
        : 0;
    if (registrationPrice === undefined) return null;

    return addGst(stayTotal + registrationPrice);
  }

  return null;
}

/**
 * Decide early_bird / standard / closed based on today
 */
export function resolvePricingTier(now = new Date()) {
  const EARLY_BIRD_END = new Date("2026-12-24T23:59:59");
  const CLOSE_DATE = new Date("2027-01-05T23:59:59");

  if (now > CLOSE_DATE) return { closed: true, tier: null };
  if (now <= EARLY_BIRD_END) return { closed: false, tier: "early_bird" };
  return { closed: false, tier: "standard" };
}