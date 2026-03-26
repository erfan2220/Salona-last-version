import microphoneIcon from "@new-ui/assets/PurchaseSubscription/microphone.svg";
import searchIcon from "@new-ui/assets/PurchaseSubscription/Search.svg";

type Props = {
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
    className?: string;
};

const SearchBar: React.FC<Props> = ({ value, onChange, placeholder = "جستجو", className = "" }) => {
    return (
        <div className={`relative my-4 mx-auto w-full ${className}`}>
            <img
                src={searchIcon}
                alt="search icon"
                className="w-[20px] h-[20px] absolute right-3 top-1/2 -translate-y-1/2"
            />
            <img
                src={microphoneIcon}
                alt="microphone icon"
                className="w-[20px] h-[20px] absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full bg-[#F4F2F8] py-3 rounded-full px-10 placeholder:text-[#9B9B9B]"
            />
        </div>
    );
};

export default SearchBar;
