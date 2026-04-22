"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import Accordion from "@/modulos/footer/components/legal/Accordion";
import QuickLinks from "@/modulos/footer/feature/legal/QuickLinks";
import { HeroBanner } from "@/shared/ui/HeroBanner";

import legalConfig from "@/modulos/footer/data/legal/legal.json";
import termsData from "@/modulos/footer/data/legal/terms.json";
import privacyData from "@/modulos/footer/data/legal/privacy.json";
import cookiesData from "@/modulos/footer/data/legal/cookies.json";

import type { LegalPageConfig, LegalPageData } from "@/modulos/footer/interfaces/legal/legal";

// Configuración de cada tipo de página legal desde JSON
const legalPages: Record<string, LegalPageConfig> = legalConfig.pages;

// Datos de cada tipo de página legal
const legalData: Record<string, LegalPageData> = {
  "terminos-y-condiciones": termsData,
  "politica-de-privacidad": privacyData,
  "politica-de-cookies": cookiesData,
};

interface LegalPageProps {
  params: Promise<{ type: string }>;
}

export default function LegalPage({ params }: LegalPageProps) {
  const { type } = use(params);
  
  const pageConfig = legalPages[type];
  const pageData = legalData[type];

  // Si no existe la configuración para este tipo, mostrar 404
  if (!pageConfig || !pageData) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <HeroBanner
          title={pageConfig.title}
          subtitle={pageConfig.subtitle}
          padding="p-6 sm:p-8 mb-8"
          maxWidth="max-w-5xl"
          subtitleClassName="text-blue-100"
        />

        <div className="max-w-5xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar - Quick Links */}
            <QuickLinks />

            {/* Main Content */}
            <main className="lg:col-span-3">
              <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-6 md:p-8">
                  {/* Last Updated Notice */}
                  <div className="mb-6 p-4 bg-blue-50 border border-blue-100">
                    <p className="text-sm text-blue-800">
                      <span className="font-semibold">Última actualización:</span>{" "}
                      {pageData.lastUpdated}. {pageConfig.lastUpdatedNote}
                    </p>
                  </div>

                  {/* Accordion Component */}
                  <Accordion sections={pageData.sections} />

                  {/* Footer Section (only for terms) */}
                  {pageConfig.footerTitle && pageConfig.footerContent && (
                    <div className="mt-12 p-6 bg-gray-50 border border-gray-200">
                      <h3 className="text-lg font-bold text-gray-900 mb-3">
                        {pageConfig.footerTitle}
                      </h3>
                      {pageConfig.footerContent.map((text, index) => (
                        <p
                          key={index}
                          className={`${index === 0 ? "text-gray-600 mb-4" : "text-sm text-gray-500"}`}
                        >
                          {text}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}