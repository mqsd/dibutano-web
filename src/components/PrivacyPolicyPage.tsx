import { Shield, Award, Leaf, Users, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";

interface PrivacyPolicyPageProps {
  onGoBack: () => void;
  onPrivacyClick: () => void;
  onGoToPortfolio: () => void;
}

export function PrivacyPolicyPage({ onGoBack, onPrivacyClick, onGoToPortfolio }: PrivacyPolicyPageProps) {
  return (
    <div className="min-h-screen bg-white">
      <Navigation 
        onGoToHome={onGoBack}
        onGoToPortfolio={onGoToPortfolio}
      />

      {/* Breadcrumb Navigation */}
      <section className="bg-gray-50 py-4 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink 
                  onClick={onGoBack}
                  className="cursor-pointer hover:text-dibutano-orange transition-colors"
                >
                  Inicio
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>
                <ChevronRight className="h-4 w-4" />
              </BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage className="text-dibutano-navy">
                  Política de Privacidad
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </section>

      {/* Content */}
      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Page Title */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl text-dibutano-navy mb-4">Política de Privacidad</h1>
            <p className="text-xl text-gray-600">
              Sistema de Gestión Integrado - Calidad, Medio Ambiente y Seguridad
            </p>
          </div>
          
          {/* Introduction */}
          <Card className="border-0 shadow-xl mb-8">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-dibutano-gradient rounded-full flex items-center justify-center">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-2xl text-dibutano-navy">
                  Sistema de Gestión Integrado
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-gray-700 leading-relaxed">
                En <strong>DIBUTANO, S.L.</strong> dedicados a instalación y mantenimiento de gas, tenemos establecido un sistema de gestión integrado, tomando como referencia las normas <strong>UNE-EN ISO 9001:2015</strong>, <strong>UNE-EN ISO 14001:2015</strong> e <strong>ISO 45001:2018</strong>, con el fin de aumentar la confianza en nuestros clientes y otras partes interesadas, a través del reconocimiento público que supone la certificación del mismo.
              </p>
              <p className="text-gray-700 leading-relaxed">
                De esta manera, toda la organización está implicada en la consecución de la calidad de nuestros servicios, la protección del medio ambiente y la seguridad y salud en el trabajo, procurando difundir una cultura de mejora continua.
              </p>
            </CardContent>
          </Card>

          {/* Commitments Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Award className="h-5 w-5 text-white" />
                  </div>
                  <CardTitle className="text-lg">Calidad</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Servicios de calidad y satisfacción total del cliente
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <Leaf className="h-5 w-5 text-white" />
                  </div>
                  <CardTitle className="text-lg">Medio Ambiente</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Protección ambiental y uso sostenible de recursos
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-dibutano-orange rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <CardTitle className="text-lg">Seguridad</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Condiciones seguras y saludables de trabajo
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Commitments */}
          <Card className="border-0 shadow-xl mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-dibutano-navy">
                Nuestros Compromisos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-6">
                Nuestros compromisos en materia de calidad, medio ambiente, y seguridad y salud en el trabajo incluyen, entre otros:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Proporcionar a los clientes servicios de calidad",
                  "Procurar en todo momento la satisfacción de nuestros clientes",
                  "Proporcionar condiciones de trabajo seguro y saludable para la prevención de lesiones y deterioro de la salud relacionado con el trabajo",
                  "Cumplir los requisitos legales y otros requisitos",
                  "Eliminar los peligros y reducir los riesgos para la SST",
                  "Fomentar la consulta y la participación de los trabajadores, y de los representantes de los trabajadores",
                  "Trabajar para la mejora continua de nuestro desempeño ambiental, nuestras actividades y servicios, y la seguridad y salud en el trabajo"
                ].map((commitment, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-dibutano-orange rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm text-gray-700">{commitment}.</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Benefits */}
          <Card className="border-0 shadow-xl mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-dibutano-navy">
                Beneficios de Nuestro Sistema
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-gray-700 leading-relaxed">
                Este sistema nos permite controlar el cumplimiento de los requisitos de los clientes, los legales y otros requisitos que la organización suscribe voluntariamente con las partes interesadas, tanto en materia de calidad como de medio ambiente y/o seguridad y salud en el trabajo.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Además, nos permite gestionar adecuadamente nuestros aspectos ambientales y proteger el medio ambiente, aspecto que controlamos a través de la adecuada gestión de nuestros residuos y de la formación de nuestros trabajadores para prevenir la contaminación y fomentar el uso sostenible de recursos.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Nuestro sistema de gestión integrado constituye la herramienta ideal para la planificación y el control de los servicios a nuestros clientes y los aspectos ambientales asociados a nuestras actividades.
              </p>
            </CardContent>
          </Card>

          {/* Certification Standards */}
          <Card className="border-0 shadow-xl mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-dibutano-navy">
                Normas de Certificación
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-blue-50 rounded-lg">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg text-dibutano-navy mb-2">ISO 9001:2015</h3>
                  <p className="text-sm text-gray-600">Sistema de Gestión de Calidad</p>
                </div>
                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Leaf className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg text-dibutano-navy mb-2">ISO 14001:2015</h3>
                  <p className="text-sm text-gray-600">Sistema de Gestión Ambiental</p>
                </div>
                <div className="text-center p-6 bg-orange-50 rounded-lg">
                  <div className="w-16 h-16 bg-dibutano-orange rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg text-dibutano-navy mb-2">ISO 45001:2018</h3>
                  <p className="text-sm text-gray-600">Sistema de Gestión de Seguridad y Salud</p>
                </div>
              </div>
            </CardContent>
          </Card>

    

        </div>
      </main>

      <Footer onPrivacyClick={onPrivacyClick} />
    </div>
  );
}