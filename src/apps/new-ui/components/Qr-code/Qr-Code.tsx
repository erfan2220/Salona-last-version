// import QRCodeDisplay from "@new-ui/pages/explore/+components/QRCodeDisplay"; // Import the component

import QRCodeDisplay from "./QRCodeDisplay";

const NewExplore = () => {
  return (
    <div className="explore-page-wrapper flex flex-col pb-32">
      {/* Other components and content */}
      <QRCodeDisplay url="https://aparat.com/example" />{" "}
      {/* Provide the URL to encode */}
      {/* Other components and content */}
    </div>
  );
};

export default NewExplore;
