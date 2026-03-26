import TabsChange from "./TabsChange";

const AdvanceAppointment = () => {
  return (
    <div className="w-full max-w-2xl flex flex-col mt-8 items-center justify-center min-h-40 px-4">
      {/* ============= */}
      <div className="flex flex-col items-center justify-center">
        <p className="text-[#AA00FF] text-xl font-semibold">نوبت پیشرفته</p>
        <div>
          <TabsChange />
        </div>
      </div>
    </div>
  );
};

export default AdvanceAppointment;
