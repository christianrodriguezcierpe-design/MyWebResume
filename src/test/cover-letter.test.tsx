import { describe, it, expect, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import CoverLetter from "@/pages/CoverLetter";
import Hero from "@/components/sections/Hero";
import { content } from "@/lib/content";

const renderAt = (path: string, lang: "en" | "es") => {
  window.localStorage.setItem("lang", lang);
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/cover-letter" element={<CoverLetter />} />
        </Routes>
      </MemoryRouter>
    </LanguageProvider>,
  );
};

afterEach(() => window.localStorage.clear());

describe("CoverLetter", () => {
  it.each(["en", "es"] as const)("renders the whole letter in %s", (lang) => {
    const { container } = renderAt("/cover-letter", lang);
    const text = container.textContent ?? "";
    const { coverLetter, contact, hero } = content[lang];

    expect(text).toContain(hero.role);
    expect(text).toContain(contact.email);
    expect(text).toContain("christianrodriguezcierpe-design.github.io/MyWebResume");
    for (const piece of [
      coverLetter.heading,
      coverLetter.salutation,
      coverLetter.intro,
      coverLetter.rolesLead,
      ...coverLetter.roles,
      ...coverLetter.body,
      coverLetter.closing,
    ]) {
      expect(text).toContain(piece);
    }

    const back = screen.getByRole("link", { name: coverLetter.backLabel });
    expect(back.getAttribute("href")).toBe("/");
  });

  it.each(["en", "es"] as const)("is linked from the Hero in %s", (lang) => {
    renderAt("/", lang);
    const link = screen.getByRole("link", { name: content[lang].coverLetter.linkLabel });
    expect(link.getAttribute("href")).toBe("/cover-letter");
  });

  // The site is public: the phone number lives only in JobHunt's local files.
  it("never carries a phone number", () => {
    const serialized = JSON.stringify(content);
    expect(serialized).not.toMatch(/\+?56\s?9\s?\d{4}\s?\d{4}/);
    expect(serialized).not.toMatch(/\+?1[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4}/);
  });
});
