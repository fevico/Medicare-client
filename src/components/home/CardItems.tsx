// import { Heart } from "lucide-react";
// import { Card } from "../ui/card";

// const CardItems = () => {
//   const items = [
//     {
//       icon: Heart,
//       title: "Cardiology",
//       description: "Heart and cardiovascular care",
//     },
//     {
//       icon: Heart,
//       title: "Neurology",
//       description: "Brain, spine & nervous system",
//     },         
//     {
//       icon: Heart,
//       title: "Pediatrics",
//       description: "children & adolescent health",
//     },
//     {  
//       icon: Heart,
//       title: "Cardiology",
//       description: "Heart and cardiovascular care",
//     }, 
//   ];
  
//   return (
//     <div className="flex mt-4">
//       <div className="grid grid-cols-4 gap-4">
//         {items.map((item, index) => (
//           <Card key={index} className="border rounded-xl px-4">
//             <div className="space-y-1">
//               <div className="bg-blue-100 w-10 h-10 rounded-xl flex justify-center items-center">
//                 <item.icon className=" text-blue-700" />
//               </div>
//               <h4 className="font-semibold">{item.title}</h4>
//               <p className="text-sm ">{item.description}</p>
//             </div>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CardItems;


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
      description: "Children & adolescent health",
    },
    {
      icon: Heart,
      title: "Maternity",
      description: "Prenatal, postnatal & OB-GYN",
    },
  ];

  return (
    <div className="mt-4">
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 w-fit">
        {items.map((item, index) => (
          <Card
            key={index}
            className="w-[180px] h-[124px] border rounded-xl px-4 py-3"
          >
            <div className="space-y-1">
              <div className="flex items-center">
                <item.icon size={22} className="text-gray-700" />
              </div>

              <h4 className="font-semibold text-sm">
                {item.title}
              </h4>

              <p className="text-sm text-gray-600">
                {item.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CardItems;