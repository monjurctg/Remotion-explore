import { z } from "zod";

export const COMP_NAME = "SaaSVideo";

export const CompositionProps = z.object({
  templateType: z.enum(["Hero", "List", "MultiFrame"]),
  title: z.string(),
  subtitle: z.string().optional(),
  backgroundImage: z.string().optional(),
  logoUrl: z.string().optional(),
  primaryColor: z.string(),
  audioUrl: z.string().optional(),
  // For List Template
  items: z.array(z.string()).optional(),
  // For Multi-Frame Template
  frames: z
    .array(
      z.object({
        title: z.string(),
        subtitle: z.string(),
        icon: z.string().optional(),
        subPoints: z.array(z.string()).optional(),
        backgroundImage: z.string().optional(),
        duration: z.number().optional(), // in seconds
        animationType: z.enum(["fade", "slide", "zoom"]).optional(),
      }),
    )
    .optional(),
});

export const defaultMyCompProps: z.infer<typeof CompositionProps> = {
  templateType: "MultiFrame",
  title: "টমেটোর প্রধান উপকারিতা",
  subtitle: "স্বাস্থ্যকর জীবনের জন্য কিছু তথ্য",
  primaryColor: "#ef4444",
  logoUrl: "https://remotion.dev/img/logo-optimized.png",
  items: [
    "স্মার্ট এডিটিং টুলস",
    "অটোমেটেড রেন্ডারিং",
    "হাই-কোয়ালিটি এক্সপোর্ট",
    "সোশ্যাল মিডিয়া রেডি",
  ],
  frames: [
    {
      title: "টমেটোর প্রধান উপকারিতা",
      subtitle: "স্বাস্থ্যকর জীবনের জন্য কিছু তথ্য",
      icon: "🩺",
      backgroundImage:
        "https://images.unsplash.com/photo-1518977676601-b53f02bad177?q=80&w=2000&auto=format&fit=crop",
      duration: 5,
    },
    {
      title: "হার্ট ভালো রাখে",
      subtitle: "টমেটোতে আছে লাইকোপিন (Lycopene)",
      icon: "❤️",
      subPoints: ["কোলেস্টেরল কমাতে সাহায্য করে", "হার্টের রোগের ঝুঁকি কমায়"],
      backgroundImage:
        "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2000&auto=format&fit=crop",
      duration: 7,
    },
    {
      title: "চোখের জন্য ভালো",
      subtitle: "টমেটোতে আছে ভিটামিন A",
      icon: "👀",
      subPoints: ["চোখের দৃষ্টি ভালো রাখে", "রাতকানা সমস্যা কমাতে সাহায্য করে"],
      backgroundImage:
        "https://images.unsplash.com/photo-1590005354167-6da97870c912?q=80&w=2000&auto=format&fit=crop",
      duration: 7,
    },
    {
      title: "ত্বক সুন্দর রাখে",
      subtitle: "স্কিনে প্রাকৃতিক উজ্জ্বলতা আনে",
      icon: "🧪",
      subPoints: ["ব্রণ কমাতে সাহায্য করে", "সূর্যের ক্ষতি থেকে রক্ষা করে"],
      backgroundImage:
        "https://images.unsplash.com/photo-1626544823105-eb951ed330d8?q=80&w=2000&auto=format&fit=crop",
      duration: 7,
    },
  ],
};

export const DURATION_IN_FRAMES = 450;
export const VIDEO_WIDTH = 720;
export const VIDEO_HEIGHT = 1280;
export const VIDEO_FPS = 30;
