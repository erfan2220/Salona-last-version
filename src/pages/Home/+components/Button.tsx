interface ButtonProps {
    name: string,
    icon: string | undefined
}

const Button = ({name, icon} : ButtonProps) => {
  return (
    <button className='flex w-[118px] h-[37px] pt-[8px] pr-[12px] pb-[8px] pl-[12px] rounded-[30px] justify-center text-[#b727ff] border-[#b727ff] border-2' >
        <img src={icon} />
        <p className='mr-1 text-center text-[#b727ff] font-vazirmatn text-xs align-middle'>{name}</p>
    </button>
  )
}

export default Button