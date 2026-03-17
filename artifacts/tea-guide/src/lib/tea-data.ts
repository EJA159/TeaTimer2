export type TeaVariety = {
  name: string;
  tempF: string;
  tempC: string;
  time: string;
  amount: string;
  notes: string;
};

export function parseTimeToSeconds(time: string): number {
  const secMatch = time.match(/(\d+)\s*sec/);
  if (secMatch) return parseInt(secMatch[1]);

  const rangeMatch = time.match(/(\d+)[–\-](\d+)\s*min/);
  if (rangeMatch) {
    const avg = (parseInt(rangeMatch[1]) + parseInt(rangeMatch[2])) / 2;
    return Math.round(avg * 60);
  }

  const singleMatch = time.match(/(\d+)\s*min/);
  if (singleMatch) return parseInt(singleMatch[1]) * 60;

  return 180;
}

export type TeaCategory = {
  type: string;
  varieties: TeaVariety[];
};

export const TEA_DATABASE: TeaCategory[] = [
  {
    type: "Black Tea",
    varieties: [
      {
        name: "Assam",
        tempF: "212",
        tempC: "100",
        time: "3–5 min",
        amount: "1 tsp loose leaf",
        notes: "Bold malty flavor. Great with milk. Don't over-steep to avoid bitterness."
      },
      {
        name: "Darjeeling",
        tempF: "195",
        tempC: "90",
        time: "2–3 min",
        amount: "1 tsp loose leaf",
        notes: 'Light floral muscatel notes. Known as the "champagne of teas." Delicate — watch steep time carefully.'
      },
      {
        name: "Earl Grey",
        tempF: "212",
        tempC: "100",
        time: "3–4 min",
        amount: "1 tsp loose leaf",
        notes: "Bergamot-scented black tea. Lovely with a splash of milk or a slice of lemon."
      },
      {
        name: "English Breakfast",
        tempF: "212",
        tempC: "100",
        time: "3–5 min",
        amount: "1 tsp loose leaf",
        notes: "Robust and brisk blend. Ideal with milk and sugar. A morning staple."
      },
      {
        name: "Ceylon",
        tempF: "212",
        tempC: "100",
        time: "3–4 min",
        amount: "1 tsp loose leaf",
        notes: "Bright, medium-bodied with hints of citrus. Excellent iced or with lemon."
      }
    ]
  },
  {
    type: "Green Tea",
    varieties: [
      {
        name: "Sencha",
        tempF: "175",
        tempC: "80",
        time: "1–2 min",
        amount: "1 tsp loose leaf",
        notes: "Grassy, vegetal, and fresh. Use cooler water to avoid bitterness. Classic Japanese everyday tea."
      },
      {
        name: "Matcha",
        tempF: "175",
        tempC: "80",
        time: "whisk 30 sec",
        amount: "1–2 tsp powder",
        notes: "Ceremonial powder. Whisk with a bamboo whisk until frothy. Rich, umami flavor."
      },
      {
        name: "Gyokuro",
        tempF: "140",
        tempC: "60",
        time: "2–3 min",
        amount: "1 tbsp loose leaf",
        notes: "Shade-grown, intensely sweet and savory. Use very cool water for best flavor."
      },
      {
        name: "Hojicha",
        tempF: "212",
        tempC: "100",
        time: "1–2 min",
        amount: "1 tbsp loose leaf",
        notes: "Roasted green tea with a nutty, caramel flavor. Low caffeine — great in the evening."
      },
      {
        name: "Genmaicha",
        tempF: "175",
        tempC: "80",
        time: "1–2 min",
        amount: "1 tsp loose leaf",
        notes: "Green tea blended with roasted brown rice. Nutty, toasty, and comforting."
      }
    ]
  },
  {
    type: "White Tea",
    varieties: [
      {
        name: "Silver Needle",
        tempF: "170",
        tempC: "77",
        time: "3–5 min",
        amount: "2 tsp loose leaf",
        notes: "The most delicate white tea. Sweet floral notes. Use gentle heat to preserve subtle flavors."
      },
      {
        name: "White Peony",
        tempF: "175",
        tempC: "80",
        time: "2–3 min",
        amount: "1–2 tsp loose leaf",
        notes: "Slightly fuller than Silver Needle. Mild floral and fruity taste."
      },
      {
        name: "Shou Mei",
        tempF: "195",
        tempC: "90",
        time: "3–5 min",
        amount: "1–2 tsp loose leaf",
        notes: "Bolder white tea with fruity and woody notes. Closest to oolong in character."
      },
      {
        name: "Darjeeling White",
        tempF: "170",
        tempC: "77",
        time: "3–4 min",
        amount: "1 tsp loose leaf",
        notes: "Rare and delicate. Subtle muscatel notes inherited from the region's terroir."
      },
      {
        name: "Ceylon White",
        tempF: "175",
        tempC: "80",
        time: "2–4 min",
        amount: "1 tsp loose leaf",
        notes: "Light and slightly sweet. Floral aroma with a clean finish."
      }
    ]
  },
  {
    type: "Oolong Tea",
    varieties: [
      {
        name: "Tieguanyin",
        tempF: "195",
        tempC: "90",
        time: "2–3 min",
        amount: "1–2 tsp loose leaf",
        notes: "Floral and creamy. Multiple infusions possible — flavors evolve beautifully."
      },
      {
        name: "Da Hong Pao",
        tempF: "200",
        tempC: "93",
        time: "2–3 min",
        amount: "1–2 tsp loose leaf",
        notes: "Bold and roasted with mineral character. One of China's most prized teas."
      },
      {
        name: "Dong Ding",
        tempF: "195",
        tempC: "90",
        time: "2–4 min",
        amount: "1–2 tsp loose leaf",
        notes: "Balanced roasted oolong. Slightly nutty with a clean aftertaste."
      },
      {
        name: "Phoenix Dan Cong",
        tempF: "195",
        tempC: "90",
        time: "1–2 min",
        amount: "1–2 tsp loose leaf",
        notes: "Highly aromatic — fruity and floral. Short steep times preserve complexity."
      },
      {
        name: "Wuyi Rock",
        tempF: "200",
        tempC: "93",
        time: "2–3 min",
        amount: "1–2 tsp loose leaf",
        notes: "Earthy, roasted, and mineral-driven. Complex and deeply satisfying."
      }
    ]
  },
  {
    type: "Herbal Tea",
    varieties: [
      {
        name: "Chamomile",
        tempF: "212",
        tempC: "100",
        time: "5–10 min",
        amount: "1 tbsp dried flowers",
        notes: "Soothing and floral. Ideal before bed. Naturally caffeine-free."
      },
      {
        name: "Peppermint",
        tempF: "212",
        tempC: "100",
        time: "5–7 min",
        amount: "1 tbsp dried leaves",
        notes: "Cooling and refreshing. Great for digestion. Use a lid to keep the volatile oils in."
      },
      {
        name: "Ginger",
        tempF: "212",
        tempC: "100",
        time: "5–10 min",
        amount: "1 tsp grated fresh ginger",
        notes: "Warming and spicy. Add honey and lemon for a soothing remedy. Great for nausea."
      },
      {
        name: "Hibiscus",
        tempF: "212",
        tempC: "100",
        time: "5–7 min",
        amount: "1 tbsp dried petals",
        notes: "Tart and cranberry-like. Rich in antioxidants. Delicious hot or iced."
      },
      {
        name: "Rooibos",
        tempF: "212",
        tempC: "100",
        time: "5–7 min",
        amount: "1 tsp loose leaf",
        notes: "Naturally sweet, earthy and nutty. Caffeine-free. Kid-friendly and good with milk."
      }
    ]
  }
];
