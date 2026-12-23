import type { ComponentType, SVGProps } from "react";
import {
  ShieldCheckIcon,
  ChatBubbleLeftRightIcon,
  WrenchScrewdriverIcon,
  CubeIcon,
  CpuChipIcon,
  PresentationChartLineIcon,
  AdjustmentsHorizontalIcon,
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckIcon,
  EyeIcon,
  ViewfinderCircleIcon,
  TrophyIcon,
  SparklesIcon,
  UserGroupIcon,
  ArrowPathIcon,
  MapPinIcon,
  EnvelopeIcon,
  PhoneIcon,
  ArrowDownTrayIcon,
  DocumentTextIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";

/**
 * Set de íconos del proyecto, respaldado por Heroicons (outline, trazo 1.5).
 * `IconName` es la única API que ven los componentes/content: mapear acá
 * cualquier cambio de librería sin tocar el resto del código.
 */
export type IconName =
  | "shield"
  | "chat"
  | "wrench"
  | "package"
  | "cpu"
  | "gauge"
  | "valve"
  | "arrowRight"
  | "chevronLeft"
  | "chevronRight"
  | "check"
  | "eye"
  | "target"
  | "award"
  | "spark"
  | "users"
  | "refresh"
  | "mapPin"
  | "mail"
  | "phone"
  | "download"
  | "document"
  | "chart";

const iconMap: Record<IconName, ComponentType<SVGProps<SVGSVGElement>>> = {
  shield: ShieldCheckIcon,
  chat: ChatBubbleLeftRightIcon,
  wrench: WrenchScrewdriverIcon,
  package: CubeIcon,
  cpu: CpuChipIcon,
  gauge: PresentationChartLineIcon,
  valve: AdjustmentsHorizontalIcon,
  arrowRight: ArrowRightIcon,
  chevronLeft: ChevronLeftIcon,
  chevronRight: ChevronRightIcon,
  check: CheckIcon,
  eye: EyeIcon,
  target: ViewfinderCircleIcon,
  award: TrophyIcon,
  spark: SparklesIcon,
  users: UserGroupIcon,
  refresh: ArrowPathIcon,
  mapPin: MapPinIcon,
  mail: EnvelopeIcon,
  phone: PhoneIcon,
  download: ArrowDownTrayIcon,
  document: DocumentTextIcon,
  chart: ChartBarIcon,
};

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 24, ...props }: IconProps) {
  const Component = iconMap[name];
  return (
    <Component
      width={size}
      height={size}
      strokeWidth={1.5}
      aria-hidden="true"
      {...props}
    />
  );
}
