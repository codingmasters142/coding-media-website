import {
  Armchair, ArrowRight, ArrowUpRight, BookOpen, Books, CheckCircle, Code, Compass, Ear, Globe, Handshake, Heartbeat,
  ImageSquare, Layout, List, DotsThreeVertical, MapPin, Megaphone, Package, PaintBrush, PencilRuler, Robot, RocketLaunch, ShoppingCart, Sparkle, Storefront, TrendUp, UsersThree, WhatsappLogo, X, CalendarCheck, ArrowLeft, Phone, Envelope, PaperPlaneTilt, MagnifyingGlass, ShareNetwork, Target, Article, ShoppingBag, ChatCircleDots, Lightning, Funnel, Browser, DeviceMobile, ListChecks, Gear, Check, Diamond, TShirt, Wrench, Pill, ForkKnife, Lamp, Boat, FileText, Receipt, Printer, ArrowsClockwise, Clock, SquaresFour, FilePdf, Plus, Minus, FacebookLogo, InstagramLogo, LinkedinLogo, YoutubeLogo, Link, FolderOpen, Image, CaretDown, ArrowDown, CurrencyInr,
} from '@phosphor-icons/react'
import {
  Lightbulb, Bed, Television, FirstAidKit, Drop, Car, Wall, Plant, PencilSimple, Factory, Handbag,
  Buildings, HardHat, GraduationCap, CookingPot, Gift, Airplane, Couch, Eye, Syringe, Cylinder, Tag, PenNib, Scales, Scissors, User,
  Truck, Plug, Power, Fan, SolarPanel, BatteryFull, Ruler, Table, Stack, SealCheck, ClipboardText, Cpu, House, FilmSlate,
  Tooth, Barbell, PawPrint, Flask, ShieldCheck, Briefcase, GameController, Bathtub, Wine, Key, Certificate, ChartBar, Student, Toolbox, Bank, Coffee, Translate, Scan,
  Database, QrCode, Motorcycle, DeviceTablet, Broom, Confetti, Tree, Money, UserPlus, Fingerprint, Calculator, Kanban, Headset, Ticket, Heart, Presentation, TreeStructure, Baby, CreditCard, IdentificationCard, Star, StarHalf,
} from '@phosphor-icons/react'

// Every icon on the site is a flat SVG from one family (Phosphor). Filled weight by
// default; the catalog design page passes weight="regular" for line icons.
// Never use text, emoji, letters or icon fonts as icons. Add new icons here.
const ICONS = {
  Armchair, ArrowRight, ArrowUpRight, BookOpen, Books, CheckCircle, Code, Compass, Ear, Globe, Handshake, Heartbeat,
  ImageSquare, Layout, List, DotsThreeVertical, MapPin, Megaphone, Package, PaintBrush, PencilRuler, Robot, RocketLaunch, ShoppingCart, Sparkle, Storefront, TrendUp, UsersThree, WhatsappLogo, X, CalendarCheck, ArrowLeft, Phone, Envelope, PaperPlaneTilt, MagnifyingGlass, ShareNetwork, Target, Article, ShoppingBag, ChatCircleDots, Lightning, Funnel, Browser, DeviceMobile, ListChecks, Gear, Check, Diamond, TShirt, Wrench, Pill, ForkKnife, Lamp, Boat, FileText, Receipt, Printer, ArrowsClockwise, Clock, SquaresFour, FilePdf, Plus, Minus, FacebookLogo, InstagramLogo, LinkedinLogo, YoutubeLogo, Link, FolderOpen, Image, CaretDown, ArrowDown, CurrencyInr,
  Lightbulb, Bed, Television, FirstAidKit, Drop, Car, Wall, Plant, PencilSimple, Factory, Handbag,
  Buildings, HardHat, GraduationCap, CookingPot, Gift, Airplane, Couch, Eye, Syringe, Cylinder, Tag, PenNib, Scales, Scissors, User,
  Truck, Plug, Power, Fan, SolarPanel, BatteryFull, Ruler, Table, Stack, SealCheck, ClipboardText, Cpu, House, FilmSlate,
  Tooth, Barbell, PawPrint, Flask, ShieldCheck, Briefcase, GameController, Bathtub, Wine, Key, Certificate, ChartBar, Student, Toolbox, Bank, Coffee, Translate, Scan,
  Database, QrCode, Motorcycle, DeviceTablet, Broom, Confetti, Tree, Money, UserPlus, Fingerprint, Calculator, Kanban, Headset, Ticket, Heart, Presentation, TreeStructure, Baby, CreditCard, IdentificationCard, Star, StarHalf,
}

export default function Icon({ name, size = 24, className = '', ...rest }) {
  const Component = ICONS[name]
  if (!Component) return null
  return <Component weight="fill" size={size} className={className} aria-hidden="true" focusable="false" {...rest} />
}
