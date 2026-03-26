interface SectionNameProps {
    icon: string;
    name: string;
}

const SectionName = ({ icon, name }: SectionNameProps) => {
  return (
    <div className="flex items-center gap-2 mt-3" dir="rtl">
      <img src={icon} alt={name} className="w-6 h-6 mr-2" />
      <span className="text-lg font-medium font-vazirmatn text-[#76558F]">{name}</span>
    </div>
  )
}

export default SectionName