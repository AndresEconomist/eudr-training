import React from 'react';
import { X } from 'lucide-react';
import { useI18n } from '../../i18n/i18n';
import { eudrRules } from '../../rules/rulesLoader';

export const LegalDisclaimerContent: React.FC = () => {
  const { tri } = useI18n();

  const paragraphs = [
    tri(
      'Ce site web est un prototype expérimental en cours de développement, conçu uniquement à des fins d’information et de formation. Il est fourni « en l’état », sans garantie d’aucune sorte, expresse ou implicite, notamment quant à son exactitude, son exhaustivité, son actualité ou son adéquation à un usage particulier.',
      'This website is an experimental prototype and work in progress developed for informational and educational purposes only. It is provided “as is” without warranty of any kind, express or implied, including as to accuracy, completeness, currency, or fitness for a particular purpose.',
      'Este sitio web es un prototipo experimental en desarrollo, creado únicamente con fines informativos y educativos. Se ofrece «tal cual», sin garantía de ningún tipo, expresa ni implícita, incluida su exactitud, integridad, actualidad o idoneidad para un fin determinado.'
    ),
    tri(
      'Rien sur ce site ne constitue un avis juridique, réglementaire, douanier ou de conformité, et ce prototype ne doit pas être utilisé pour des décisions commerciales, d’approvisionnement, d’exportation, de dédouanement ou de conformité au Règlement européen contre la déforestation (RDUE). Les entreprises et opérateurs restent seuls responsables de vérifier toutes les exigences légales européennes et nationales applicables auprès de conseils juridiques qualifiés et des autorités compétentes.',
      'Nothing on this website constitutes legal, regulatory, customs, or compliance advice, and this prototype must not be relied upon for commercial, sourcing, export, customs clearance, or EU Deforestation Regulation (EUDR) compliance decisions. Enterprises and operators remain solely responsible for verifying all applicable EU and national legal requirements with qualified legal counsel and competent authorities.',
      'Nada en este sitio web constituye asesoramiento jurídico, normativo, aduanero o de cumplimiento, y este prototipo no debe utilizarse para tomar decisiones comerciales, de abastecimiento, exportación, despacho aduanero o cumplimiento del Reglamento de la UE sobre deforestación (EUDR). Las empresas y operadores siguen siendo los únicos responsables de verificar todos los requisitos legales europeos y nacionales aplicables ante asesores jurídicos cualificados y autoridades competentes.'
    ),
    tri(
      'Les constats, interprétations et outils présentés ici — y compris les synthèses pays, les recherches d’essences et les références satellitaires tierces — relèvent de l’équipe projet et ne reflètent pas nécessairement les vues du Groupe de la Banque mondiale, de ses Administrateurs ou des gouvernements qu’ils représentent. Le Groupe de la Banque mondiale ne garantit pas l’exactitude des données externes et ne cautionne pas les sites web tiers.',
      'The findings, interpretations, and tools presented herein—including country summaries, species lookups, and third-party satellite imagery—are those of the project team and do not necessarily reflect the views of the World Bank Group, its Executive Directors, or the governments they represent. The World Bank Group does not guarantee the accuracy of external data or endorse third-party websites.',
      'Las conclusiones, interpretaciones y herramientas aquí presentadas —incluidos los resúmenes por país, las búsquedas de especies y las referencias satelitales de terceros— pertenecen al equipo del proyecto y no reflejan necesariamente la opinión del Grupo Banco Mundial, de sus Directores Ejecutivos ni de los gobiernos que representan. El Grupo Banco Mundial no garantiza la exactitud de los datos externos ni respalda sitios web de terceros.'
    ),
    tri(
      'Ni le Groupe de la Banque mondiale ni les bailleurs du Fonds fiduciaire Umbrella Facility for Trade n’assument de responsabilité pour toute erreur, omission, perte, sanction ou retard douanier découlant directement ou indirectement de l’utilisation de ce prototype.',
      'Neither the World Bank Group nor the Umbrella Facility for Trade Trust Fund donors assume any liability for any errors, omissions, losses, penalties, or customs delays arising directly or indirectly from the use of this prototype.',
      'Ni el Grupo Banco Mundial ni los donantes del Fondo Fiduciario Umbrella Facility for Trade asumen responsabilidad alguna por errores, omisiones, pérdidas, sanciones o retrasos aduaneros derivados directa o indirectamente del uso de este prototipo.'
    )
  ];

  return (
    <div className="space-y-3 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
      {paragraphs.map((p, idx) => (
        <p key={idx}>{p}</p>
      ))}
    </div>
  );
};

interface LegalDisclaimerModalProps {
  open: boolean;
  onClose: () => void;
}

export const LegalDisclaimerModal: React.FC<LegalDisclaimerModalProps> = ({ open, onClose }) => {
  const { tri } = useI18n();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-disclaimer-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#DDD8CC] bg-white p-6 shadow-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <h2
            id="legal-disclaimer-modal-title"
            className="font-editorial text-lg font-bold text-[#0C291E] sm:text-xl"
          >
            {tri(
              'Statut du prototype & Mentions légales complètes',
              'Prototype Status & Full Legal Disclaimer',
              'Estado del prototipo y Aviso legal completo'
            )}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={tri('Fermer', 'Close', 'Cerrar')}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="py-5">
          <LegalDisclaimerContent />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs text-slate-500">
          <span>
            {tri('Dernière mise à jour :', 'Last updated:', 'Última actualización:')}{' '}
            <strong className="font-semibold text-slate-700">{eudrRules.lastUpdated}</strong>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#0C291E] px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-900"
          >
            {tri('Fermer', 'Close', 'Cerrar')}
          </button>
        </div>
      </div>
    </div>
  );
};
