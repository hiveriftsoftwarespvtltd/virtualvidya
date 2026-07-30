// import { Card, CardContent, CardFooter } from "./ui/card";
// import { Button } from "./ui/button";
// import { Badge } from "./ui/badge";
// import { MapPin } from "lucide-react";
// import { Link, useNavigate } from "react-router";
// import type { College } from "../data/colleges";

// interface CollegeCardProps {
//   college: College;
// }

// export function CollegeCard({ college }: CollegeCardProps) {
//   const navigate = useNavigate();

//   const handleCardClick = (e: React.MouseEvent) => {
//     const target = e.target as HTMLElement;
//     if (target.closest("button") || target.closest("a")) return;
//     navigate(`/colleges/${college.id}`);
//   };

//   return (
//     <Card
//       className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer border"
//       onClick={handleCardClick}
//     >
//       <CardContent className="p-6">
//         {/* Logo + Title */}
//         <div className="flex items-center gap-4 mb-4">
//           {/* ✅ FIXED LOGO CONTAINER */}
//           <img
//             src={
//               college.logo.startsWith("http")
//                 ? college.logo
//                 : new URL(
//                     `../../assets/ImagesColleges/${college.logo}`,
//                     import.meta.url,
//                   ).href
//             }
//             alt={college.name}
//             className="max-h-10 object-contain"
//             onError={(e) => {
//               e.currentTarget.src =
//                 "https://via.placeholder.com/80x50?text=Logo";
//             }}
//           />

//           <div className="flex-1 min-w-0">
//             <h3 className="font-semibold text-lg leading-tight line-clamp-2">
//               {college.name}
//             </h3>
//             <div className="flex items-center gap-1 text-sm text-gray-600">
//               <MapPin className="h-4 w-4" />
//               <span>{college.location}</span>
//             </div>
//           </div>
//         </div>

//         {/* Courses */}
//         <div className="mb-4">
//           <p className="text-sm text-gray-600 mb-2">Courses Offered:</p>
//           <div className="flex flex-wrap gap-2">
//             {college.courses.slice(0, 4).map((course) => (
//               <Badge key={course} variant="secondary" className="text-xs">
//                 {course}
//               </Badge>
//             ))}
//             {college.courses.length > 4 && (
//               <Badge variant="secondary" className="text-xs">
//                 +{college.courses.length - 4} more
//               </Badge>
//             )}
//           </div>
//         </div>

//         {/* Accreditations */}
//         <div className="flex flex-wrap gap-2">
//           {college.accreditations.slice(0, 3).map((acc) => (
//             <Badge key={acc} className="text-xs bg-blue-100 text-blue-700">
//               {acc}
//             </Badge>
//           ))}
//         </div>
//       </CardContent>

//       {/* Buttons */}
//       <CardFooter className="p-6 pt-0">
//         <div className="w-full space-y-3">
//           <Button
//             asChild
//             className="w-full bg-[#2B5BA6] hover:bg-[#1E4278] text-white font-semibold"
//           >
//             <Link to="/contact">Apply Now</Link>
//           </Button>

//           <Button
//             asChild
//             className="w-full bg-[#FF7B35] hover:bg-[#E66520] text-white font-semibold"
//           >
//             <Link to={`/colleges/${college.id}`}>View Details</Link>
//           </Button>
//         </div>
//       </CardFooter>
//     </Card>
//   );
// }






// import { useState } from "react";
// import { Card, CardContent, CardFooter } from "./ui/card";
// import { Button } from "./ui/button";
// import { Badge } from "./ui/badge";
// import { MapPin } from "lucide-react";
// import { Link, useNavigate } from "react-router";
// import type { College } from "../data/colleges";
// import { LeadPopup } from "./LeadPopup";

// interface CollegeCardProps {
//   college: College;
// }

// export function CollegeCard({ college }: CollegeCardProps) {
//   const navigate = useNavigate();

//   const [openPopup, setOpenPopup] = useState(false);

//   const handleCardClick = (e: React.MouseEvent) => {
//     const target = e.target as HTMLElement;

//     if (target.closest("button") || target.closest("a")) return;

//     navigate(`/colleges/${college.id}`);
//   };

//   return (
//     <>
//       <Card
//         className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer border"
//         onClick={handleCardClick}
//       >
//         <CardContent className="p-6">
//           {/* Logo + College Name */}
//           <div className="flex items-center gap-4 mb-4">
//             <img
//               src={
//                 college.logo.startsWith("http")
//                   ? college.logo
//                   : new URL(
//                       `../../assets/ImagesColleges/${college.logo}`,
//                       import.meta.url
//                     ).href
//               }
//               alt={college.name}
//               className="max-h-10 object-contain"
//               onError={(e) => {
//                 e.currentTarget.src =
//                   "https://via.placeholder.com/80x50?text=Logo";
//               }}
//             />

//             <div className="flex-1 min-w-0">
//               <h3 className="font-semibold text-lg leading-tight line-clamp-2">
//                 {college.name}
//               </h3>

//               <div className="flex items-center gap-1 text-sm text-gray-600">
//                 <MapPin className="h-4 w-4" />
//                 <span>{college.location}</span>
//               </div>
//             </div>
//           </div>

//           {/* Courses */}
//           <div className="mb-4">
//             <p className="text-sm text-gray-600 mb-2">Courses Offered:</p>

//             <div className="flex flex-wrap gap-2">
//               {college.courses.slice(0, 4).map((course) => (
//                 <Badge key={course} variant="secondary" className="text-xs">
//                   {course}
//                 </Badge>
//               ))}

//               {college.courses.length > 4 && (
//                 <Badge variant="secondary" className="text-xs">
//                   +{college.courses.length - 4} more
//                 </Badge>
//               )}
//             </div>
//           </div>

//           {/* Accreditations */}
//           <div className="flex flex-wrap gap-2">
//             {college.accreditations.slice(0, 3).map((acc) => (
//               <Badge
//                 key={acc}
//                 className="text-xs bg-blue-100 text-blue-700"
//               >
//                 {acc}
//               </Badge>
//             ))}
//           </div>
//         </CardContent>

//         {/* Footer Buttons */}
//         <CardFooter className="p-6 pt-0">
//           <div className="w-full space-y-3">

//             {/* APPLY NOW BUTTON */}
//             <Button
//               onClick={(e) => {
//                 e.stopPropagation();
//                 setOpenPopup(true);
//               }}
//               className="w-full bg-[#2B5BA6] hover:bg-[#1E4278] text-white font-semibold"
//             >
//               Apply Now
//             </Button>

//             {/* VIEW DETAILS BUTTON */}
//             <Button
//               asChild
//               className="w-full bg-[#FF7B35] hover:bg-[#E66520] text-white font-semibold"
//             >
//               <Link to={`/colleges/${college.id}`}>
//                 View Details
//               </Link>
//             </Button>

//           </div>
//         </CardFooter>
//       </Card>

//       {/* LEAD POPUP */}
//       <LeadPopup
//         open={openPopup}
//         onOpenChange={setOpenPopup}
//       />
//     </>
//   );
// }



import { useState } from "react";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { MapPin } from "lucide-react";
import { Link, useNavigate } from "react-router";
import type { College } from "../data/colleges";
import { LeadPopup } from "./LeadPopup";

interface CollegeCardProps {
  college: College;
}

export function CollegeCard({ college }: CollegeCardProps) {
  const navigate = useNavigate();

  const [openPopup, setOpenPopup] = useState(false);

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;

    if (target.closest("button") || target.closest("a")) return;

    navigate(`/colleges/${college.id}`);
  };

  return (
    <>
      <Card
        className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer border flex flex-col"
        onClick={handleCardClick}
      >
        <CardContent className="p-6 flex-grow">

          <div className="flex items-center gap-4 mb-4">
            <img
              src={
                college.logo.startsWith("http")
                  ? college.logo
                  : new URL(
                      `../../assets/ImagesColleges/${college.logo}`,
                      import.meta.url
                    ).href
              }
              alt={college.name}
              className="w-16 h-12 object-contain flex-shrink-0"
              onError={(e) => {
                e.currentTarget.src =
                  "https://via.placeholder.com/80x50?text=Logo";
              }}
            />

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg">
                {college.name}
              </h3>

              <div className="flex items-center gap-1 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>{college.location}</span>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">
              Courses Offered:
            </p>

            <div className="flex flex-wrap gap-2">
              {college.courses.slice(0, 4).map((course) => (
                <Badge key={course}>
                  {course}
                </Badge>
              ))}
            </div>
          </div>

        </CardContent>

        <CardFooter className="p-6 pt-0">
          <div className="w-full space-y-3">

            <Button
              onClick={(e) => {
                e.stopPropagation();
                setOpenPopup(true);
              }}
              className="w-full bg-[#2B5BA6]"
            >
              Apply Now
            </Button>

            <Button asChild className="w-full bg-[#FF7B35]">
              <Link to={`/colleges/${college.id}`}>
                View Details
              </Link>
            </Button>

          </div>
        </CardFooter>
      </Card>

      <LeadPopup
        open={openPopup}
        onOpenChange={setOpenPopup}
        collegeName={college.name}
        collegeId={college.id}
      />
    </>
  );
}