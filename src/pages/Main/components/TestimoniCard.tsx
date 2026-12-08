import { Star } from "lucide-react";
import Avatar from "../../../assets/icons/userAvatar.png";

type Props = {
  rating: number;
  content: string;
  name: string;
  title: string;
};

const TestimoniCard = ({ content, name, title }: Props) => {
  return (
    <div className="border p-3 rounded-[8px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={Avatar} className="w-[30px]" />
          <p className="text-[14px]">{name}</p>
        </div>
        <div>
          <Star fill="yellow" size={20} />
        </div>
      </div>
      <div className="mt-2.5">
        <div className="border-b py-1.5">
          <p className="text-[14px] line-clamp-1">{title}</p>
        </div>
        <p className="text-[14px] mt-2 line-clamp-3">{content}</p>
        <div className="mt-3">
          <img
            src="https://www.dummyimg.in/placeholder?width=1366&height=768&text=image.png"
            className="h-[200px] w-full  rounded-[8px]"
          />
        </div>
      </div>
    </div>
  );
};

export default TestimoniCard;
