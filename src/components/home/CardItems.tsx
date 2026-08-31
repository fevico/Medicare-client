import { Heart } from "lucide-react";
import { Card } from "../ui/card";

const CardItems = () => {
  const items = [
    {
      icon: Heart,
      title: "Cardiology",
      description: "Heart and cardiovascular care",
    },
    {
      icon: Heart,
      title: "Neurology",
      description: "Brain, spine & nervous system",
    },         
    {
      icon: Heart,
      title: "Pediatrics",
      description: "children & adolescent health",
    },
    {  
      icon: Heart,
      title: "Cardiology",
      description: "Heart and cardiovascular care",
    }, 
  ];
  
  return (
    <div className="flex mt-4">
      <div className="grid grid-cols-4 gap-4">
        {items.map((item, index) => (
          <Card key={index} className="border rounded-xl px-4">
            <div className="space-y-1">
              <div className="bg-blue-100 w-10 h-10 rounded-xl flex justify-center items-center">
                <item.icon className=" text-blue-700" />
              </div>
              <h4 className="font-semibold">{item.title}</h4>
              <p className="text-sm ">{item.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CardItems;
