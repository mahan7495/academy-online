export type Teacher = {
  id: string;
  name: string;
  title: string;
  avatar: string;
  courseCount: number;
  studentCount: number;
  socialIcons: string[];
  glowClass?: "primary" | "secondary";
};

export const teachers: Teacher[] = [
  {
    id: "ali-alavi",
    name: "دکتر علی علوی",
    title: "متخصص یادگیری ماشین و پردازش داده",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC7UMo1uLpCkgwSWCDpuNBCIL_9RcpgrXPdHhGEoUtIZgWJ5tY_E0MKUJ0lotM_dXSsnMZ5z_C-7csoIUZma9ifLumpCwtWEJXSi3xo3ziQVrxsUMYmDe_CJU8VyiNqUltc05kMy1gYI8aJRM8hFtPStLziDL-6435jtXkTqGGZE3fTqh7LOay1DrqVZyOXLkfj2NbUOXMB3zD7_0Yvpmfg6glBioOl5-LMg_b2fCdDEjwnWlYrxJRMxwneGrfx1Df0XbqE-4KfK2w",
    courseCount: 5,
    studentCount: 1200,
    socialIcons: ["terminal", "link"],
    glowClass: "primary",
  },
  {
    id: "sara-rezaei",
    name: "مهندس سارا رضایی",
    title: "توسعه‌دهنده ارشد فرانت‌اند و UI/UX",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDO1aHpXiAizuWo7u6dh8cM_zIXhQ-2433rVVwDgXAWvV1tzUc3nZfzT-aDfOe78y_RYxC2WKLHYFFwFDjvX8hFeEW7FWUZYUlZ-qE6xnSJ2Jirb4wcwUVVph3j28dsRanUTuFmQeWA2JyDvwHDLsLgiwfuSZbLiy8XW1YU5KVyTBPoZ0Kt3vOtpmAPAsJfDFVe3S1QODGtfISqlPvVBG_mAXtHmae1Qd2U6CXpiGcOZd8VSkHmGZU5CrnMlTAryQYCrYrVc7OWdXk",
    courseCount: 8,
    studentCount: 2400,
    socialIcons: ["code", "palette"],
    glowClass: "secondary",
  },
  {
    id: "aria-setodeh",
    name: "دکتر آریا ستوده",
    title: "پژوهشگر ارشد هوش مصنوعی و NLP",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAhFshLm8XeR8xijoPYCIl5W02twO9DIEDe6hLX5VrFVAoz0qi4rXGzXFXZwW5qQKLEmtmJkoF4ynwT965k8ROMXItaqhCt4_uIZg9Q4V6Pw5aV-eNCIjpkkY-UKfGhb-5rnM0ODVf7iOdJ7upbvZ2rWq7bNWLAf0jSdmXcX_vQ0elMSQeFZX0IPj9G_YVS46EuLgZEyoUjFMcA3ZvWGJELrM8poqKjdl_tTrAJOMp1LHzNvpAXXFhkoH4tMJjQiwaaZkyganmuibo",
    courseCount: 2,
    studentCount: 850,
    socialIcons: ["science", "share"],
    glowClass: "primary",
  },
  {
    id: "mahan-rafoosheh",
    name: "مهندس ماهان رفوشه",
    title: "معمار سیستم و متخصص امنیت شبکه",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCUwZ2Q4Nym8VwmJV-abAgLkxr4lQTAGNFtDMZYwgI9RvyWpVAcfzLjVmICWWsadiABWYxdgX9WckjNcYZ3hU-Yg6zhtMQowTnLrZUEcBRcsGVos8dsSExXjgjCozZmQ_GbAyYnsPA3AydbmZUiHqtZSq8J3CrrT7bGbkvmzgxEDREgFWgTvK5Q1fKtEM_G3Zh2XykgZX9lRUAvXRmnqneuhXc46jzggm0mW658SLCv9JD-0vQkrOY4MEPcHou9GHjZn9U4ar3oCJ8",
    courseCount: 6,
    studentCount: 1900,
    socialIcons: ["security", "cloud"],
    glowClass: "secondary",
  },
];

export function getTeacherById(id: string): Teacher | undefined {
  return teachers.find((teacher) => teacher.id === id);
}

export const teachCtaIllustration =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCj6xW8k8jWNCmbYbSv5gcAZPVL7BxdAbINDM_-uSVSDYn0nZIHHm0hUZu3mwY5AHDo2lcwY2uc8IXG8T-pp3kpRGGRcx_Fmtcf-yNajZ4c5HHgDXlo6lCY_D3hotqY-HlrhtxXpvvpBgbakLOBWgr3ABCO-sKvjwUupHtaN8aUtYRq5Bi58fxDxoMkg2trrR3MyjfUOq6goMhBYsP3g1RuY4PrgCduJ7bmpjaE9R5I0j3tr2mP6rTk7vhbo81EoEKwUM-CSIYzQvc";
