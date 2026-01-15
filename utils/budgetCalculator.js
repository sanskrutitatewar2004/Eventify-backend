const calculateBudget = (total, eventType) => {
  const ratios = {
    wedding: { venue: 0.4, food: 0.3, decor: 0.15, costume: 0.1, misc: 0.05 },
    birthday: { venue: 0.3, food: 0.35, decor: 0.15, costume: 0.1, misc: 0.1 },
    party: { venue: 0.25, food: 0.4, decor: 0.15, costume: 0.1, misc: 0.1 },
    anniversary: { venue: 0.3, food: 0.35, decor: 0.15, costume: 0.1, misc: 0.1 },
  };

  const r = ratios[eventType] || ratios.party;

  return {
    venue: Math.round(total * r.venue),
    food: Math.round(total * r.food),
    decor: Math.round(total * r.decor),
    costume: Math.round(total * r.costume),
    misc: Math.round(total * r.misc),
  };
};

module.exports = calculateBudget;
