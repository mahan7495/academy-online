export type Course = {
  slug: string;
  title: string;
  detailTitle: string;
  shortTitle?: string;
  instructor: string;
  instructorId?: string;
  instructorAvatar: string;
  rating: number;
  reviewCount: number;
  downloadCount: number;
  lastUpdated: string;
  price: number;
  listPrice: number;
  discount: number;
  image: string;
  badge?: string;
  tag?: string;
  category: string;
  breadcrumb: string[];
  description: string;
  aboutParagraphs: string[];
  learningOutcomes: string[];
  duration: string;
  projects: number;
  progress?: number;
  lastWatchedChapter?: number;
  catalogBadge?: "PREMIUM" | "NEW" | "HOT";
  catalogTitle?: string;
  catalogPrice?: number;
};

export type CourseChapter = {
  id: number;
  title: string;
  duration: string;
  locked: boolean;
};

export type CartItem = {
  courseSlug: string;
  title: string;
  subtitle: string;
  price: number;
  image: string;
};

export const user = {
  name: "ماهان رفوشه",
  firstName: "ماهان",
  email: "example@mail.com",
  avatar:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDZmLSU576KIpE5genilbE5E5-hbhFNuRW0egEhvDSnHKLNRxYcBJErXkhXk1IbQGwEaJHP-fXyk9tkRmGwmQrzGgtr1Ajon7ft_Zlq8M2qvZNxABD1c0nvSq3Xu_MXyjcktBC3qRsp_UdI5idsmJs_DlVxKk3qjEKkYq-RTwlKZTZSaSFjrcTUxmuKz9I77l0f19TRnFbVz4bw8FmC9-rQaAe9uUZk58etriXJzU51KoyrahfMSAlLKH6OreWi4Qsdhw72Bp29zMU",
  stats: {
    activeCourses: 3,
    completedCourses: 5,
    learningHours: 120,
    points: 2450,
    rank: 12,
  },
};

export const courses: Course[] = [
  {
    slug: "llm-architecture",
    title: "طراحی معماری مدل‌های زبان بزرگ (LLMs)",
    detailTitle: "معماری مدل‌های زبان بزرگ (LLMs) و یادگیری تقویتی",
    shortTitle: "معماری مدل‌های زبان بزرگ",
    instructor: "دکتر علی علوی",
    instructorId: "ali-alavi",
    instructorAvatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAS9Azv4AIDGHd4eKAU6zlbqs7sahaxrudAKrXre2eqf9RYumhSC1k7Nwdw_vM64kS_VmLiFmE_vOu_Qmq6jcvR3-ZEN7TGOTCrVLZ5lm43PYAe28SQN9drrFEIk4nrJYBS4A_FpNvpf6oniq70PIo-W5Wg3PKTZZCZja5YFKLmdQmsJnvT95JGwuPWj_9Dm2UDfLtsP6QAlneKDr0Uut49B_ZJ85te7wRm8M7QPO5-ntnfSdfJKT6rRimlokgbUDZHheQLvS3xB64",
    rating: 4.8,
    reviewCount: 1240,
    downloadCount: 8420,
    lastUpdated: "خرداد ۱۴۰۳",
    price: 1200000,
    listPrice: 1800000,
    discount: 32,
    image: "/images/course-llm.png",
    badge: "ویژه",
    tag: "هوش مصنوعی",
    category: "هوش مصنوعی",
    breadcrumb: ["خانه", "برنامه‌نویسی", "هوش مصنوعی"],
    description:
      "در این دوره با معماری ترنسفورمر، مکانیزم Attention، RLHF و استقرار مدل‌های زبانی در محیط production آشنا می‌شوید.",
    aboutParagraphs: [
      "در این دوره جامع، شما با اصول بنیادین و پیشرفته مدل‌های زبان بزرگ (LLMs) و یادگیری تقویتی آشنا خواهید شد. ما از مبانی معماری Transformer شروع کرده و تا پیاده‌سازی RLHF برای بهینه‌سازی خروجی مدل پیش می‌رویم.",
      "این دوره برای مهندسان AI، دانشمندان داده و علاقه‌مندانی طراحی شده که می‌خواهند فراتر از استفاده ساده از APIها رفته و درک عمیقی از نحوه کارکرد مدل‌هایی مانند GPT-4 و Llama پیدا کنند.",
    ],
    learningOutcomes: [
      "درک عمیق مکانیزم Attention و Transformer",
      "پیاده‌سازی RLHF برای بهینه‌سازی خروجی مدل",
      "کار با ابزارهای Fine-tuning مدل‌های متن‌باز",
      "استقرار مدل‌های LLM در محیط عملیاتی",
    ],
    duration: "۲۴ ساعت",
    projects: 10,
    progress: 65,
    lastWatchedChapter: 3,
    catalogBadge: "PREMIUM",
    catalogTitle:
      "معماری مدل‌های زبان بزرگ (LLMs) - بررسی Gemini و GPT-4",
    catalogPrice: 1500000,
  },
  {
    slug: "reinforcement-learning-ppo",
    title: "پروژه محور: یادگیری تقویتی و PPO",
    detailTitle: "یادگیری تقویتی و PPO در پایتون — پروژه محور",
    shortTitle: "یادگیری تقویتی",
    instructor: "مهندس سارا رضایی",
    instructorId: "sara-rezaei",
    instructorAvatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBODVJ2jNMvsxeDibMdgGrHgWb8AbCw4lsGBFuSWUp83jSYzP-1HXd9pKwqajhQJjzW1tWGngM1-IMUlgAU7ISXjNNsR2GCG78vki_Ayq9H66S0-G-tbuXfgNkyILG6xXPXMV9vwlkXuQ1_4ULqa9hh7uENrIyp-H3dg4B0VE6az6fMLnbwjckM6jOhsj1qkVO4MfuYtsh6UfCme1BU1NsFx69srEbu3eCwlPu-8KxdNBM2AyJoJBkR8ijooFnJkmn6lvP6yMJYXAE",
    rating: 4.8,
    reviewCount: 892,
    downloadCount: 6150,
    lastUpdated: "اردیبهشت ۱۴۰۳",
    price: 950000,
    listPrice: 1400000,
    discount: 32,
    image: "/images/course-rl.png",
    badge: "ویژه",
    tag: "پایتون",
    category: "پایتون",
    breadcrumb: ["خانه", "برنامه‌نویسی", "پایتون"],
    description:
      "کارگاه عملی پیاده‌سازی الگوریتم‌های یادگیری تقویتی و PPO در پایتون با تمرکز بر پروژه‌های رباتیک.",
    aboutParagraphs: [
      "در این دوره پروژه‌محور، الگوریتم‌های یادگیری تقویتی از مفاهیم پایه تا PPO را در پایتون پیاده‌سازی می‌کنید. هر فصل با تمرین عملی و کد واقعی همراه است.",
      "مناسب برای توسعه‌دهندگانی که می‌خواهند در حوزه رباتیک، بازی‌سازی AI و بهینه‌سازی تصمیم‌گیری خودکار مهارت پیدا کنند.",
    ],
    learningOutcomes: [
      "پیاده‌سازی محیط‌های Gymnasium و Custom Env",
      "درک Policy Gradient و Advantage Estimation",
      "پیاده‌سازی کامل الگوریتم PPO",
      "اتصال عامل RL به شبیه‌سازهای رباتیک",
    ],
    duration: "۱۸ ساعت",
    projects: 8,
    progress: 30,
    lastWatchedChapter: 2,
    catalogBadge: "NEW",
    catalogTitle: "یادگیری تقویتی و پیاده‌سازی PPO",
    catalogPrice: 1200000,
  },
  {
    slug: "quantum-neural-networks",
    title: "شبیه‌سازی شبکه‌های عصبی کوانتومی",
    detailTitle: "مبانی شبکه‌های عصبی کوانتومی و شبیه‌سازی",
    shortTitle: "شبکه‌های عصبی کوانتومی",
    instructor: "دکتر آریا ستوده",
    instructorId: "aria-setodeh",
    instructorAvatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAbkWgANl0UQlBzKB_NRSZL8amGWWmExgK5KWAdqjF2eB9WAeIgvulUUoLa5g2q_x_CCAAzYi7mmwTqbGTyaxZWkIqenLzN_TfyJBLaU7uWiQhTJh4HhJjmSzO173S9YLZelkcJm27WqLM16g9bLRuy3o_oGclKWBRDQE25kXiGdgF8ONhxPEs_20InD_3Xp6a_pTKacRNKr_uQucDSXo3f_GRtWjSkDqT_PUqjKcw5ryu4FSy4X8pR2-j6USlcWsIsElBnViLR4Ao",
    rating: 4.8,
    reviewCount: 654,
    downloadCount: 4380,
    lastUpdated: "فروردین ۱۴۰۳",
    price: 1100000,
    listPrice: 1600000,
    discount: 31,
    image: "/images/course-quantum-neural.png",
    badge: "ویژه",
    tag: "کوانتوم",
    category: "کوانتوم",
    breadcrumb: ["خانه", "علوم پایه", "کوانتوم"],
    description:
      "مبانی محاسبات کوانتومی و شبکه‌های عصبی کوانتومی با رویکرد علمی و پروژه‌محور.",
    aboutParagraphs: [
      "این دوره مفاهیم محاسبات کوانتومی را با شبکه‌های عصبی ترکیب می‌کند. از qubit و دروازه‌های کوانتومی تا مدل‌سازی شبکه عصبی کوانتومی را یاد می‌گیرید.",
      "برای دانشجویان و پژوهشگرانی که می‌خواهند در مرز فناوری AI و فیزیک کوانتومی فعالیت کنند طراحی شده است.",
    ],
    learningOutcomes: [
      "درک مفاهیم Qubit و Superposition",
      "ساخت مدارهای کوانتومی ساده",
      "طراحی شبکه عصبی کوانتومی (QNN)",
      "شبیه‌سازی با ابزارهای PennyLane و Qiskit",
    ],
    duration: "۲۰ ساعت",
    projects: 6,
    progress: 85,
    lastWatchedChapter: 4,
    catalogBadge: "HOT",
    catalogTitle: "شبیه‌سازی شبکه‌های عصبی کوانتومی در Qiskit",
    catalogPrice: 2100000,
  },
  {
    slug: "quantum-machine-learning",
    title: "مبانی Quantum Machine Learning",
    detailTitle: "مبانی Quantum Machine Learning",
    shortTitle: "QML",
    instructor: "دکتر آریا ستوده",
    instructorId: "aria-setodeh",
    instructorAvatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAbkWgANl0UQlBzKB_NRSZL8amGWWmExgK5KWAdqjF2eB9WAeIgvulUUoLa5g2q_x_CCAAzYi7mmwTqbGTyaxZWkIqenLzN_TfyJBLaU7uWiQhTJh4HhJjmSzO173S9YLZelkcJm27WqLM16g9bLRuy3o_oGclKWBRDQE25kXiGdgF8ONhxPEs_20InD_3Xp6a_pTKacRNKr_uQucDSXo3f_GRtWjSkDqT_PUqjKcw5ryu4FSy4X8pR2-j6USlcWsIsElBnViLR4Ao",
    rating: 4.7,
    reviewCount: 428,
    downloadCount: 2910,
    lastUpdated: "دی ۱۴۰۲",
    price: 900000,
    listPrice: 1200000,
    discount: 25,
    image: "/images/course-qml.png",
    tag: "کوانتوم",
    category: "کوانتوم",
    breadcrumb: ["خانه", "علوم پایه", "کوانتوم"],
    description:
      "آشنایی با مبانی یادگیری ماشین کوانتومی و الگوریتم‌های ترکیبی کلاسیک-کوانتومی.",
    aboutParagraphs: [
      "این دوره مقدماتی شما را با مفاهیم Quantum Machine Learning آشنا می‌کند و پل ارتباطی بین محاسبات کوانتومی و یادگیری ماشین می‌سازد.",
      "مناسب برای دانشجویان علوم کامپیوتر و فیزیک که می‌خواهند وارد حوزه QML شوند.",
    ],
    learningOutcomes: [
      "درک تفاوت ML کلاسیک و کوانتومی",
      "پیاده‌سازی الگوریتم‌های ساده QML",
      "کار با داده‌های کوچک در مدارهای Variational",
      "ارزیابی مدل‌های ترکیبی",
    ],
    duration: "۱۶ ساعت",
    projects: 4,
    catalogTitle: "مبانی Quantum Machine Learning",
    catalogPrice: 900000,
  },
];

export const courseChapters: Record<string, CourseChapter[]> = {
  "llm-architecture": [
    { id: 1, title: "مقدمه بر هوش مصنوعی", duration: "۲۵ دقیقه", locked: false },
    { id: 2, title: "مبانی معماری ترنسفورمر", duration: "۴۵ دقیقه", locked: true },
    { id: 3, title: "درک مکانیزم Attention", duration: "۵۰ دقیقه", locked: true },
    { id: 4, title: "بهینه‌سازی خروجی مدل", duration: "۴۰ دقیقه", locked: true },
    { id: 5, title: "استقرار در محیط عملیاتی", duration: "۵۵ دقیقه", locked: true },
  ],
  "reinforcement-learning-ppo": [
    { id: 1, title: "مقدمه بر یادگیری تقویتی", duration: "۳۰ دقیقه", locked: false },
    { id: 2, title: "Markov Decision Process", duration: "۴۰ دقیقه", locked: true },
    { id: 3, title: "Policy Gradient Methods", duration: "۵۵ دقیقه", locked: true },
    { id: 4, title: "پیاده‌سازی PPO", duration: "۶۰ دقیقه", locked: true },
    { id: 5, title: "پروژه نهایی: رباتیک", duration: "۹۰ دقیقه", locked: true },
  ],
  "quantum-neural-networks": [
    { id: 1, title: "مقدمه محاسبات کوانتومی", duration: "۳۵ دقیقه", locked: false },
    { id: 2, title: "دروازه‌ها و مدارهای کوانتومی", duration: "۴۵ دقیقه", locked: true },
    { id: 3, title: "Variational Quantum Circuits", duration: "۵۰ دقیقه", locked: true },
    { id: 4, title: "Quantum Neural Networks", duration: "۴۵ دقیقه", locked: true },
    { id: 5, title: "پروژه شبیه‌سازی QNN", duration: "۷۰ دقیقه", locked: true },
  ],
  "quantum-machine-learning": [
    { id: 1, title: "مقدمه QML", duration: "۲۰ دقیقه", locked: false },
    { id: 2, title: "Feature Maps کوانتومی", duration: "۳۵ دقیقه", locked: true },
    { id: 3, title: "Variational Classifiers", duration: "۴۰ دقیقه", locked: true },
    { id: 4, title: "پروژه پایانی QML", duration: "۵۵ دقیقه", locked: true },
  ],
};

export function courseToCartItem(course: Course): CartItem {
  return {
    courseSlug: course.slug,
    title: course.catalogTitle ?? course.shortTitle ?? course.title,
    subtitle: course.description,
    price: course.price,
    image: course.image,
  };
}

export function getCoursesByInstructorId(instructorId: string): Course[] {
  return courses.filter((course) => course.instructorId === instructorId);
}

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getDefaultEnrolledSlugs(): string[] {
  return courses
    .filter((course) => course.progress !== undefined)
    .map((course) => course.slug);
}

export function getDefaultLastWatchedMap(): Record<string, number> {
  return Object.fromEntries(
    courses
      .filter((course) => course.lastWatchedChapter !== undefined)
      .map((course) => [course.slug, course.lastWatchedChapter!]),
  );
}

export function getCourseChapter(
  slug: string,
  chapterId: number,
): CourseChapter | undefined {
  return courseChapters[slug]?.find((chapter) => chapter.id === chapterId);
}

export function getCartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}
