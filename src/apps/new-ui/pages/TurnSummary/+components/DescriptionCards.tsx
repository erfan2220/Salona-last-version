
const DescriptionCards = () => {
  return (
    <div className="w-[390px] mx-auto space-y-4 text-right">
        <div className="flex justify-center gap-4">
            <div className='w-[171px] h-[213px]'>
                <p className='mb-3'>• توضیحات خودم</p>
                <div className="font-vazirmatn text-[12px] font-[400] bg-[#fcf6ff] rounded-xl p-4 w-[171px] h-[181px]">
                برای ناخونای پریسا باید لمنت های براق کد GL-87 گلاوسی مارک براون بگیرم.  
                برای کوتاهی رنگ N بگیرم که میخواد ذاکره کنه.  
                تقریبا ۴۰ دقیقه باید وقت بذارم که مجموعا با ناخن بشه ۲ ساعت که برسم انجام بدم.
                </div>
            </div>

            <div className='w-[171px] h-[213px]'>
                <p className='mb-3'>• توضیحات مشتری</p>
                <div className="font-vazirmatn text-[12px] font-[400] w-[171px] h-[181px] bg-[#fafafa] rounded-xl p-4">
                مهناز چون من شاید نیم ساعت دیر برسم
                </div>
            </div>
        </div>
    </div>
  )
}

export default DescriptionCards