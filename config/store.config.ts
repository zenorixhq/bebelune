export interface StoreConfig {
  meta: {
    name: string;
    tagline: string;
    description: string;
    url: string;
    favicon: string;
  };
  brand: {
    logo: {
      text: string;
      subtext: string;
      imageUrl: string;
    };
    contact: {
      email: string;
      phone: string;
      whatsappNumber: string;
      address: string;
      hours: string;
    };
    socials: {
      instagram: string;
      whatsapp: string;
    };
  };
  commerce: {
    currencySymbol: string;
    freeShippingThreshold: number;
    shippingFeeKerala: number;
    shippingFeeOutsideKerala: number;
    activeCoupons: {
      code: string;
      discountType: "percentage" | "fixed";
      amount: number;
      minSpend?: number;
      description: string;
    }[];
  };
  features: {
    announcementText: string;
  };
}

export const storeConfig: StoreConfig = {
  meta: {
    name: "bebelune",
    tagline: "Made for Little Moments",
    description:
      "Small-batch organic babywear, heirloom knits, soft muslin swaddles, and pre-walker footwear crafted for gentle beginnings.",
    url: "https://bebelune.vercel.app",
    favicon: "/logo.jpg",
  },
  brand: {
    logo: {
      text: "bebelune",
      subtext: "Made for Little Moments",
      imageUrl: "/logo.jpg",
    },
    contact: {
      email: "hello@bebelune.in",
      phone: "+91 98470 00000",
      whatsappNumber: "919847000000",
      address: "Kerala, India · Pan-India Express Shipping",
      hours: "Mon – Sat: 9:30 AM – 7:30 PM IST",
    },
    socials: {
      instagram: "https://instagram.com",
      whatsapp: "https://wa.me/919847000000",
    },
  },
  commerce: {
    currencySymbol: "Rs.",
    freeShippingThreshold: 1999,
    shippingFeeKerala: 50,
    shippingFeeOutsideKerala: 80,
    activeCoupons: [
      {
        code: "BEBELUNE5",
        discountType: "percentage",
        amount: 5,
        description: "5% off your first babywear order",
      },
      {
        code: "WELCOME10",
        discountType: "percentage",
        amount: 10,
        minSpend: 1499,
        description: "10% off orders above Rs. 1,499",
      },
      {
        code: "FREESHIP",
        discountType: "fixed",
        amount: 80,
        minSpend: 999,
        description: "Complimentary shipping on orders above Rs. 999",
      },
    ],
  },
  features: {
    announcementText:
      "Complimentary shipping above Rs. 1,999 · Kerala Rs. 50 · Pan-India Rs. 80 · Use BEBELUNE5 for 5% off",
  },
};
