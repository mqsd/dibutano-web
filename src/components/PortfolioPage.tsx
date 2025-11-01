import { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Building2,
  Zap,
  Factory,
  Car,
  Fuel,
  ExternalLink,
  ChevronRight,
  Star,
  Award,
  Users,
  Wrench,
  Gauge,
  Truck,
  Lightbulb,
  CheckSquare,
  Target,
  AlertTriangle,
  Settings,
  Sun,
  Flame,
  HardHat,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Navigation } from "./Navigation";
import { PortfolioImage } from "./PortfolioImage";
import DibutanoLogo from "figma:asset/81d5fde3cd6b61d47255257912c0d893cedc3c46.png";

// Import all the Dibutano project images
import depositionsImage1 from "figma:asset/4435e47c960db028efde155f575caec39fb362a9.png";
import depositionsImage2 from "figma:asset/cea8769e86d60905091b488062863d17ea473cb2.png";
import depositionsImage3 from "figma:asset/875b32942c492d3340c15cd02653dab988463ac3.png";
import depositionsImage4 from "figma:asset/5eea6097937e5e3218bd6c74f1f3292da9300419.png";
import depositionsImage5 from "figma:asset/1fb2a14643cfac3e1bc66005f56db6eed9f922cc.png";
import aceroImage1 from "figma:asset/5bf9d628faee50ee6e36b0d5cd3a440dd332c55e.png";
import aceroImage2 from "figma:asset/9dc0bd0ee3f1a3587d0fe359ff108bbe192e1702.png";
import polietilenoImage1 from "figma:asset/e3e68e40ae0932a633efb49c5f5b968b41ba7b3c.png";
import polietilenoImage2 from "figma:asset/83ae62dd4836d10e14feae0b22e958d81a0bce4e.png";
import mantenimientoImage1 from "figma:asset/10e1f5d70618d2a3ba82219dcc8de78e600c30b3.png";
import mantenimientoImage2 from "figma:asset/61950600a2c1ecf12a186e9a1bd6d5aa58ea7b2d.png";
import photovoltaicaImage1 from "figma:asset/a780a60945c68bf05a876f322310d554e3460990.png";
import photovoltaicaImage2 from "figma:asset/823950f48173f8e1ff54b7c66c53a8a0a7e044f3.png";

interface PortfolioPageProps {
  onGoBack: () => void;
}

export function PortfolioPage({
  onGoBack,
}: PortfolioPageProps) {
  const [activeSection, setActiveSection] = useState<
    | "depositions"
    | "acero"
    | "polietileno"
    | "mantenimiento"
    | "photovoltaica"
  >("depositions");

  const sections = [
    { id: "depositions", label: "Depositions", count: 3 },
    { id: "acero", label: "Ejecución Acero", count: 2 },
    {
      id: "polietileno",
      label: "Ejecución Polietileno",
      count: 2,
    },
    { id: "mantenimiento", label: "Mantenimiento", count: 3 },
    { id: "photovoltaica", label: "Photovoltaica", count: 3 },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Header */}
      <section className="bg-dibutano-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 ">
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
               
                <h1 className="text-3xl md:text-4xl lg:text-5xl">
                  Portfolio de Proyectos
                </h1>
              </div>
              <p className="text-xl opacity-90 max-w-2xl">
                Descubre nuestros proyectos más destacados
                organizados por especialidades técnicas
              </p>
            </div>
            <Button
              variant="outline"
              onClick={onGoBack}
              className="bg-white text-dibutano-navy hover:bg-gray-100 text-base px-8 py-4 h-auto shadow-lg"
            >
              <ArrowLeft className="mr-2 h-5 w-5" />
              Volver al Inicio
            </Button>
          </div>
        </div>
      </section>

      {/* Navigation Tabs - Fixed visibility issue */}
      <section className="bg-white border-b border-gray-200 sticky top-0 z-[100] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto scrollbar-hide">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() =>
                  setActiveSection(section.id as any)
                }
                className={`py-4 px-2 border-b-2 transition-all duration-200 whitespace-nowrap text-sm md:text-base ${
                  activeSection === section.id
                    ? "border-dibutano-orange text-dibutano-orange bg-orange-50/50"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <span className="block">{section.label}</span>
                <span className="text-xs opacity-75">
                  ({section.count} proyectos)
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="py-16">
        {activeSection === "depositions" && (
          <DepositionsSection />
        )}
        {activeSection === "acero" && <AceroSection />}
        {activeSection === "polietileno" && (
          <PolietilenoSection />
        )}
        {activeSection === "mantenimiento" && (
          <MantenimientoSection />
        )}
        {activeSection === "photovoltaica" && (
          <PhotovoltaicaSection />
        )}
      </main>
    </div>
  );
}

function DepositionsSection() {
  const projects = [
    {
      id: 1,
      title: "Instalacíon de Depósito de 50.000 litros",
      image: depositionsImage1,
    },

    {
      id: 3,
      title: "Instalacíon de Depósito Enterrado 10.000 litros",
      image: depositionsImage3,
    },
    {
      id: 4,
      title: "Instalacíon de Depósito Individual 4.000 litros",
      image: depositionsImage4,
    },
    {
      id: 5,
      title: "Instalacíon Surtidor Autogas",
      image: depositionsImage5,
    },
    {
      id: 2,
      title: "Instalacíon de Depósito Individual 2450 litros",
      image: depositionsImage2,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-dibutano-gradient rounded-full flex items-center justify-center">
            <Factory className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl text-gray-900">
              Depositions
            </h2>
            <p className="text-lg text-gray-600">
              Instalaciones de depósitos y sistemas de
              almacenamiento
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <PortfolioImage
            key={project.id}
            id={project.id}
            title={project.title}
            image={project.image}
          />
        ))}
      </div>
    </div>
  );
}

function AceroSection() {
  const projects = [
    {
      id: 1,
      title: "Instalación Vaporizador Propano",
      image: aceroImage1,
    },
    {
      id: 2,
      title:
        "Instalación Bocas de Carga depositos enterrados 115000 litros",
      image: aceroImage2,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-dibutano-gradient rounded-full flex items-center justify-center">
            <Settings className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl text-gray-900">
              Ejecución Acero
            </h2>
            <p className="text-lg text-gray-600">
              Instalaciones de redes de gas en tuberías de acero
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <PortfolioImage
            key={project.id}
            id={project.id}
            title={project.title}
            image={project.image}
          />
        ))}
      </div>
    </div>
  );
}

function PolietilenoSection() {
  const projects = [
    {
      id: 1,
      title: "Instalación Red Enterrada 63",
      image: polietilenoImage1,
    },
    {
      id: 2,
      title: "Instalación Red Enterrada 110",
      image: polietilenoImage2,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-dibutano-gradient rounded-full flex items-center justify-center">
            <Truck className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl text-gray-900">
              Ejecución Polietileno
            </h2>
            <p className="text-lg text-gray-600">
              Redes de distribución en polietileno de alta
              densidad
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <PortfolioImage
            key={project.id}
            id={project.id}
            title={project.title}
            image={project.image}
          />
        ))}
      </div>
    </div>
  );
}

function MantenimientoSection() {
  const projects = [
    {
      id: 1,
      title: "Mantenimiento Redes",
      image: mantenimientoImage1,
    },
    {
      id: 2,
      title: "Vaporizador de Propano",
      image: mantenimientoImage2,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-dibutano-gradient rounded-full flex items-center justify-center">
            <Wrench className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl text-gray-900">
              Mantenimiento
            </h2>
            <p className="text-lg text-gray-600">
              Servicios de mantenimiento preventivo y correctivo
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <PortfolioImage
            key={project.id}
            id={project.id}
            title={project.title}
            image={project.image}
          />
        ))}
      </div>
    </div>
  );
}

function PhotovoltaicaSection() {
  const projects = [
    {
      id: 1,
      title: "Instalación 10kW",
      image: photovoltaicaImage1,
    },
    {
      id: 2,
      title: "Instalación 100kW",
      description:
        "Instalación solar para autoconsumo industrial con seguimiento solar y optimizadores",
      image: photovoltaicaImage2,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-dibutano-gradient rounded-full flex items-center justify-center">
            <Sun className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl text-gray-900">
              Photovoltaica
            </h2>
            <p className="text-lg text-gray-600">
              Instalaciones de energía solar fotovoltaica
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <PortfolioImage
            key={project.id}
            id={project.id}
            title={project.title}
            image={project.image}
          />
        ))}
      </div>
    </div>
  );
}