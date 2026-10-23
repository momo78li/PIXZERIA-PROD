import { useLocation } from "wouter";

function scrollToHomeSection(sectionId: string) {
  const element = document.getElementById(sectionId);
  if (!element) return;

  const top = element.getBoundingClientRect().top + window.scrollY - 76;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

export function useHomeSectionNavigation() {
  const [location, setLocation] = useLocation();

  return (sectionId: string) => {
    if (location !== "/") {
      setLocation("/");
      // This callback survives the legal page unmount; wait for the home page to render.
      window.setTimeout(() => scrollToHomeSection(sectionId), 150);
      return;
    }

    scrollToHomeSection(sectionId);
  };
}
