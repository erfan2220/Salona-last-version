const Header: React.FC<{ title?: string }> = ({ title = "فرم نظرسنجی" }) => {
    return (
        <div className="max-w-2xl items-center justify-center mx-auto">
            <div className="relative z-50 flex h-[70px] justify-center mb-4">
                <div className="fixed bg-white py-6 block w-full max-w-2xl text-center mt-2.5 font-vazirmatn font-medium text-[20px] text-[#AA00FF] self-center">
                    {title}
                </div>
            </div>
        </div>
    );
};

export default Header;
