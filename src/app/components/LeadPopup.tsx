// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from "./ui/dialog";
// import { Input } from "./ui/input";
// import { Label } from "./ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "./ui/select";
// import { useState } from "react";
// import { courses } from "../data/colleges";
// import { Sparkles, User, Mail, Phone, GraduationCap } from "lucide-react";

// interface LeadPopupProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
// }

// export function LeadPopup({ open, onOpenChange }: LeadPopupProps) {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     course: "",
//   });

//   const [errors, setErrors] = useState({
//     email: "",
//     phone: "",
//   });

//   const validateEmail = (email: string): boolean => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   };

//   const validatePhone = (phone: string): boolean => {
//     return /^\d{10}$/.test(phone);
//   };

//   const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.replace(/\D/g, ""); // Remove non-numeric characters
//     if (value.length <= 10) {
//       setFormData({ ...formData, phone: value });
//       if (value.length > 0 && value.length !== 10) {
//         setErrors({
//           ...errors,
//           phone: "Phone number must be exactly 10 digits",
//         });
//       } else {
//         setErrors({ ...errors, phone: "" });
//       }
//     }
//   };

//   const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setFormData({ ...formData, email: value });
//     if (value && !validateEmail(value)) {
//       setErrors({ ...errors, email: "Please enter a valid email address" });
//     } else {
//       setErrors({ ...errors, email: "" });
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     const newErrors = {
//       email:
//         formData.email && !validateEmail(formData.email)
//           ? "Please enter a valid email address"
//           : "",
//       phone: !validatePhone(formData.phone)
//         ? "Phone number must be exactly 10 digits"
//         : "",
//     };

//     setErrors(newErrors);

//     if (newErrors.email || newErrors.phone) return;

//     try {
//       const response = await fetch(
//         "https://virtualvidya.in/api/v1/contact.php",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             full_name: formData.name,
//             email: formData.email,
//             phone: formData.phone,
//             course: formData.course,
//           }),
//         },
//       );

//       const data = await response.json();

//       if (response.ok) {
//         alert("✅ Thank you! Our counselor will contact you soon.");
//         onOpenChange(false);

//         // Reset form
//         setFormData({
//           name: "",
//           email: "",
//           phone: "",
//           course: "",
//         });
//         setErrors({ email: "", phone: "" });
//       } else {
//         alert("❌ Something went wrong. Please try again.");
//         console.error(data);
//       }
//     } catch (error) {
//       console.error("API Error:", error);
//       alert("❌ Server error. Please try later.");
//     }
//   };

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//   <DialogContent
//   className="
//     w-[95%] 
//     sm:max-w-[420px] 
//     max-h-[90vh]              // ✅ limit height
//     overflow-y-auto           // ✅ allow scroll
//     sm:overflow-visible       // ✅ desktop no scroll
//     p-0 
//     border-0 
//     bg-white 
//     rounded-t-2xl sm:rounded-2xl
//   "
// >
//         {/* Premium Header Section with Gradient Background */}
//         <div className="relative bg-gradient-to-br from-[#2B5BA6] via-[#406DBD] to-[#2B5BA6] px-6 pt-8 pb-6 text-white overflow-hidden">
//           {/* Decorative Background Elements */}
//           <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
//           <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#FF7B35]/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
//           <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2"></div>

//           {/* Header Content */}
//           <DialogHeader className="relative space-y-4">
//             <div className="flex items-center justify-center mb-1"></div>
//             <DialogTitle className="text-center text-[28px] font-bold tracking-tight leading-tight text-white">
//               Get Free Counseling
//             </DialogTitle>
//           </DialogHeader>
//         </div>

//         {/* Form Section with Enhanced Styling */}
//         <div className="px-6 py-6 bg-gradient-to-b from-white to-gray-50/30">
//           <form onSubmit={handleSubmit} className="space-y-4">
//             {/* Name Field */}
//             <div className="space-y-2.5">
//               <Label
//                 htmlFor="name"
//                 className="text-[13px] font-semibold text-gray-800 flex items-center gap-2 tracking-wide uppercase"
//               >
//                 <User className="h-4 w-4 text-[#2B5BA6]" />
//                 Full Name *
//               </Label>
//               <Input
//                 id="name"
//                 value={formData.name}
//                 onChange={(e) =>
//                   setFormData({ ...formData, name: e.target.value })
//                 }
//                 required
//                 placeholder="Enter your full name"
//                 className="h-12 px-4 text-[15px] border-2 border-gray-200 focus:border-[#2B5BA6] focus:ring-2 focus:ring-[#2B5BA6]/10 rounded-xl transition-all duration-200 placeholder:text-gray-400 bg-white shadow-sm hover:border-gray-300"
//               />
//             </div>

//             {/* Email Field */}
//             <div className="space-y-2.5">
//               <Label
//                 htmlFor="email"
//                 className="text-[13px] font-semibold text-gray-800 flex items-center gap-2 tracking-wide uppercase"
//               >
//                 <Mail className="h-4 w-4 text-[#2B5BA6]" />
//                 Email *
//               </Label>
//               <Input
//                 id="email"
//                 type="email"
//                 value={formData.email}
//                 onChange={handleEmailChange}
//                 required
//                 placeholder="Enter your email address"
//                 className="h-10 px-4 text-[15px] border-2 border-gray-200 focus:border-[#2B5BA6] focus:ring-2 focus:ring-[#2B5BA6]/10 rounded-xl transition-all duration-200 placeholder:text-gray-400 bg-white shadow-sm hover:border-gray-300"
//               />
//               {errors.email && (
//                 <p className="text-red-500 text-sm mt-1">{errors.email}</p>
//               )}
//             </div>

//             {/* Phone Field */}
//             <div className="space-y-2.5">
//               <Label
//                 htmlFor="phone"
//                 className="text-[13px] font-semibold text-gray-800 flex items-center gap-2 tracking-wide uppercase"
//               >
//                 <Phone className="h-4 w-4 text-[#2B5BA6]" />
//                 Phone Number *
//               </Label>
//               <Input
//                 id="phone"
//                 type="tel"
//                 value={formData.phone}
//                 onChange={handlePhoneChange}
//                 required
//                 placeholder="Enter your phone number"
//                 className="h-10 px-4 text-[15px] border-2 border-gray-200 focus:border-[#2B5BA6] focus:ring-2 focus:ring-[#2B5BA6]/10 rounded-xl transition-all duration-200 placeholder:text-gray-400 bg-white shadow-sm hover:border-gray-300"
//               />
//               {errors.phone && (
//                 <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
//               )}
//             </div>

//             {/* Course Field */}
//             <div className="space-y-2.5">
//               <Label
//                 htmlFor="course"
//                 className="text-[13px] font-semibold text-gray-800 flex items-center gap-2 tracking-wide uppercase"
//               >
//                 <GraduationCap className="h-4 w-4 text-[#2B5BA6]" />
//                 Interested Course *
//               </Label>
//               <Select
//                 value={formData.course}
//                 onValueChange={(value) =>
//                   setFormData({ ...formData, course: value })
//                 }
//                 required
//               >
//                 <SelectTrigger
//                   id="course"
//                   className="h-12 px-4 text-[15px] border-2 border-gray-200 focus:border-[#2B5BA6] focus:ring-2 focus:ring-[#2B5BA6]/10 rounded-xl transition-all duration-200 bg-white shadow-sm hover:border-gray-300"
//                 >
//                   <SelectValue placeholder="Select a course" />
//                 </SelectTrigger>
//                 <SelectContent className="rounded-xl shadow-2xl border-2">
//                   {courses.map((course) => (
//                     <SelectItem
//                       key={course.id}
//                       value={course.id}
//                       className="text-[15px] cursor-pointer hover:bg-blue-50 rounded-lg my-0.5 px-3 py-2.5"
//                     >
//                       {course.name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* Submit Button with Enhanced Design */}
//             <button
//               type="submit"
//               className="w-full h-11 mt-4 bg-gradient-to-r from-[#FF7B35] to-[#E66520] hover:from-[#E66520] hover:to-[#FF7B35] text-white font-bold text-base shadow-[0_6px_20px_-5px_rgba(255,123,53,0.5)] hover:shadow-[0_8px_25px_-5px_rgba(255,123,53,0.6)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] rounded-xl uppercase tracking-wide"
//             >
//               Submit
//             </button>

//             {/* Privacy Notice */}
//             <p className="text-[13px] text-center text-gray-500 leading-relaxed pt-1">
//               Your information is secure and will only be used for counseling
//               purposes.
//             </p>
//           </form>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }












// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "./ui/dialog";

// import { Input } from "./ui/input";
// import { Label } from "./ui/label";

// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "./ui/select";

// import { useState } from "react";
// import { courses } from "../data/colleges";

// import {
//   User,
//   Mail,
//   Phone,
//   GraduationCap,
// } from "lucide-react";

// interface LeadPopupProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;

//   collegeName: string;
//   collegeId: string;
// }

// export function LeadPopup({
//   open,
//   onOpenChange,
//   collegeName,
//   collegeId,
// }: LeadPopupProps) {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     course: "",
//   });

//   const [errors, setErrors] = useState({
//     email: "",
//     phone: "",
//   });

//   /*
//   ============================
//   VALIDATIONS
//   ============================
//   */

//   const validateEmail = (email: string) => {
//     return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//   };

//   const validatePhone = (phone: string) => {
//     return /^\d{10}$/.test(phone);
//   };

//   /*
//   ============================
//   HANDLE PHONE
//   ============================
//   */

//   const handlePhoneChange = (
//     e: React.ChangeEvent<HTMLInputElement>,
//   ) => {
//     const value = e.target.value.replace(/\D/g, "");

//     if (value.length <= 10) {
//       setFormData({
//         ...formData,
//         phone: value,
//       });

//       setErrors({
//         ...errors,
//         phone:
//           value.length > 0 && value.length !== 10
//             ? "Phone number must be exactly 10 digits"
//             : "",
//       });
//     }
//   };

//   /*
//   ============================
//   HANDLE EMAIL
//   ============================
//   */

//   const handleEmailChange = (
//     e: React.ChangeEvent<HTMLInputElement>,
//   ) => {
//     const value = e.target.value;

//     setFormData({
//       ...formData,
//       email: value,
//     });

//     setErrors({
//       ...errors,
//       email:
//         value && !validateEmail(value)
//           ? "Please enter valid email"
//           : "",
//     });
//   };

//   /*
//   ============================
//   HANDLE SUBMIT
//   ============================
//   */

//   const handleSubmit = async (
//     e: React.FormEvent,
//   ) => {
//     e.preventDefault();

//     const newErrors = {
//       email:
//         !validateEmail(formData.email)
//           ? "Invalid Email"
//           : "",

//       phone:
//         !validatePhone(formData.phone)
//           ? "Phone must be 10 digits"
//           : "",
//     };

//     setErrors(newErrors);

//     if (newErrors.email || newErrors.phone) return;

//     try {
//       const response = await fetch(
//         "http://localhost:3000/api/leads",
//         {
//           method: "POST",

//           headers: {
//             "Content-Type": "application/json",
//           },

//           body: JSON.stringify({
//             full_name: formData.name,
//             email: formData.email,
//             phone: formData.phone,
//             course: formData.course,

//             college_name: collegeName,
//             college_id: collegeId,
//           }),
//         },
//       );

//       const data = await response.json();

//       if (response.ok) {
//         alert("✅ Lead Submitted Successfully!");

//         onOpenChange(false);

//         setFormData({
//           name: "",
//           email: "",
//           phone: "",
//           course: "",
//         });
//       } else {
//         alert(data.message || "Submission Failed");
//       }
//     } catch (error) {
//       console.error(error);

//       alert("❌ Server Error");
//     }
//   };

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="w-[95%] sm:max-w-[420px] max-h-[90vh] overflow-y-auto p-0 border-0 bg-white rounded-2xl">

//         {/* HEADER */}
//         <div className="bg-gradient-to-r from-[#2B5BA6] to-[#406DBD] px-6 py-6 text-white">
//           <DialogHeader>
//             <DialogTitle className="text-center text-2xl font-bold">
//               Get Free Counseling
//             </DialogTitle>
//           </DialogHeader>
//         </div>

//         {/* FORM */}
//         <div className="px-6 py-6">
//           <form onSubmit={handleSubmit} className="space-y-4">

//             {/* NAME */}
//             <div>
//               <Label>Full Name *</Label>

//               <Input
//                 required
//                 value={formData.name}
//                 onChange={(e) =>
//                   setFormData({
//                     ...formData,
//                     name: e.target.value,
//                   })
//                 }
//               />
//             </div>

//             {/* EMAIL */}
//             <div>
//               <Label>Email *</Label>

//               <Input
//                 type="email"
//                 required
//                 value={formData.email}
//                 onChange={handleEmailChange}
//               />

//               {errors.email && (
//                 <p className="text-red-500 text-sm">
//                   {errors.email}
//                 </p>
//               )}
//             </div>

//             {/* PHONE */}
//             <div>
//               <Label>Phone *</Label>

//               <Input
//                 required
//                 value={formData.phone}
//                 onChange={handlePhoneChange}
//               />

//               {errors.phone && (
//                 <p className="text-red-500 text-sm">
//                   {errors.phone}
//                 </p>
//               )}
//             </div>

//             {/* COURSE */}
//             <div>
//               <Label>Interested Course *</Label>

//               <Select
//                 value={formData.course}
//                 onValueChange={(value) =>
//                   setFormData({
//                     ...formData,
//                     course: value,
//                   })
//                 }
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select Course" />
//                 </SelectTrigger>

//                 <SelectContent>
//                   {courses.map((course) => (
//                     <SelectItem
//                       key={course.id}
//                       value={course.id}
//                     >
//                       {course.name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* SUBMIT */}
//             <button
//               type="submit"
//               className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600"
//             >
//               Submit
//             </button>

//           </form>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }














// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "./ui/dialog";

// import { Input } from "./ui/input";
// import { Label } from "./ui/label";

// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "./ui/select";

// import { useState } from "react";
// import { courses } from "../data/colleges";

// interface LeadPopupProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;

//   collegeName: string;
//   collegeId: string;
// }

// export function LeadPopup({
//   open,
//   onOpenChange,
//   collegeName,
//   collegeId,
// }: LeadPopupProps) {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     course: "",
//   });

//   const [errors, setErrors] = useState({
//     email: "",
//     phone: "",
//   });

//   /*
//   ===========================
//   VALIDATIONS
//   ===========================
//   */

//   const validateEmail = (email: string) => {
//     return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//   };

//   const validatePhone = (phone: string) => {
//     return /^\d{10}$/.test(phone);
//   };

//   /*
//   ===========================
//   HANDLE PHONE
//   ===========================
//   */

//   const handlePhoneChange = (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const value = e.target.value.replace(/\D/g, "");

//     if (value.length <= 10) {
//       setFormData({
//         ...formData,
//         phone: value,
//       });

//       setErrors({
//         ...errors,
//         phone:
//           value.length > 0 && value.length !== 10
//             ? "Phone number must be exactly 10 digits"
//             : "",
//       });
//     }
//   };

//   /*
//   ===========================
//   HANDLE EMAIL
//   ===========================
//   */

//   const handleEmailChange = (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const value = e.target.value;

//     setFormData({
//       ...formData,
//       email: value,
//     });

//     setErrors({
//       ...errors,
//       email:
//         value && !validateEmail(value)
//           ? "Please enter valid email"
//           : "",
//     });
//   };

//   /*
//   ===========================
//   HANDLE SUBMIT
//   ===========================
//   */

//   const handleSubmit = async (
//     e: React.FormEvent
//   ) => {
//     e.preventDefault();

//     const newErrors = {
//       email: !validateEmail(formData.email)
//         ? "Invalid Email"
//         : "",

//       phone: !validatePhone(formData.phone)
//         ? "Phone must be 10 digits"
//         : "",
//     };

//     setErrors(newErrors);

//     if (newErrors.email || newErrors.phone) return;

//     try {
//       const response = await fetch(
//         "http://localhost:3000/api/leads",
//         {
//           method: "POST",

//           headers: {
//             "Content-Type": "application/json",
//           },

//           body: JSON.stringify({
//             full_name: formData.name,
//             email: formData.email,
//             phone: formData.phone,
//             course: formData.course,

//             college_name: collegeName,
//             college_id: collegeId,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (response.ok) {
//         alert("Email Sent Successfully!");

//         onOpenChange(false);

//         setFormData({
//           name: "",
//           email: "",
//           phone: "",
//           course: "",
//         });

//         setErrors({
//           email: "",
//           phone: "",
//         });

//       } else {
//         alert(data.message || "Submission Failed");
//       }

//     } catch (error) {
//       console.error(error);

//       alert("❌ Server Error");
//     }
//   };

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="w-[95%] sm:max-w-[420px] max-h-[90vh] overflow-y-auto p-0 border-0 bg-white rounded-2xl">

//         {/* HEADER */}
//         <div className="bg-gradient-to-r from-[#2B5BA6] to-[#406DBD] px-6 py-6 text-white">
//           <DialogHeader>
//             <DialogTitle className="text-center text-2xl font-bold">
//               Get Free Counseling
//             </DialogTitle>

//             <p className="text-center text-sm mt-2 text-blue-100">
//               Selected University:
//             </p>

//             <p className="text-center text-lg font-semibold text-white">
//               {collegeName}
//             </p>
//           </DialogHeader>
//         </div>

//         {/* FORM */}
//         <div className="px-6 py-6">
//           <form onSubmit={handleSubmit} className="space-y-4">

//             {/* NAME */}
//             <div>
//               <Label>Full Name *</Label>

//               <Input
//                 required
//                 value={formData.name}
//                 onChange={(e) =>
//                   setFormData({
//                     ...formData,
//                     name: e.target.value,
//                   })
//                 }
//               />
//             </div>

//             {/* EMAIL */}
//             <div>
//               <Label>Email *</Label>

//               <Input
//                 type="email"
//                 required
//                 value={formData.email}
//                 onChange={handleEmailChange}
//               />

//               {errors.email && (
//                 <p className="text-red-500 text-sm">
//                   {errors.email}
//                 </p>
//               )}
//             </div>

//             {/* PHONE */}
//             <div>
//               <Label>Phone *</Label>

//               <Input
//                 required
//                 value={formData.phone}
//                 onChange={handlePhoneChange}
//               />

//               {errors.phone && (
//                 <p className="text-red-500 text-sm">
//                   {errors.phone}
//                 </p>
//               )}
//             </div>

//             {/* COURSE */}
//             <div>
//               <Label>Interested Course *</Label>

//               <Select
//                 value={formData.course}
//                 onValueChange={(value) =>
//                   setFormData({
//                     ...formData,
//                     course: value,
//                   })
//                 }
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select Course" />
//                 </SelectTrigger>

//                 <SelectContent>
//                   {courses.map((course) => (
//                     <SelectItem
//                       key={course.id}
//                       value={course.id}
//                     >
//                       {course.name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* SUBMIT */}
//             <button
//               type="submit"
//               className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600"
//             >
//               Submit
//             </button>

//           </form>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }


































import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

import { Input } from "./ui/input";
import { Label } from "./ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

import { useState } from "react";
import { courses } from "../data/colleges";
import { CheckCircle } from "lucide-react";
import Swal from "sweetalert2";
import { API_ENDPOINTS } from "../config/api";

interface LeadPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  collegeName: string;
  collegeId: string;
}

export function LeadPopup({
  open,
  onOpenChange,
  collegeName,
  collegeId,
}: LeadPopupProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    phone: "",
  });

  const [success, setSuccess] = useState(false);

  /*
  ===========================
  VALIDATIONS
  ===========================
  */

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone: string) => {
    return /^\d{10}$/.test(phone);
  };

  /*
  ===========================
  HANDLE PHONE
  ===========================
  */

  const handlePhoneChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value.replace(/\D/g, "");

    if (value.length <= 10) {
      setFormData({
        ...formData,
        phone: value,
      });

      setErrors({
        ...errors,
        phone:
          value.length > 0 && value.length !== 10
            ? "Phone number must be exactly 10 digits"
            : "",
      });
    }
  };

  /*
  ===========================
  HANDLE EMAIL
  ===========================
  */

  const handleEmailChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;

    setFormData({
      ...formData,
      email: value,
    });

    setErrors({
      ...errors,
      email:
        value && !validateEmail(value)
          ? "Please enter valid email"
          : "",
    });
  };

  /*
  ===========================
  HANDLE SUBMIT
  ===========================
  */

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    const newErrors = {
      email: !validateEmail(formData.email)
        ? "Invalid Email"
        : "",

      phone: !validatePhone(formData.phone)
        ? "Phone must be 10 digits"
        : "",
    };

    setErrors(newErrors);

    if (
      newErrors.email ||
      newErrors.phone ||
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.course
    ) {
      Swal.fire({
        icon: "warning",
        title: "Complete the form",
        text: "Please fill out all fields and correct any validation errors before submitting.",
      });
      return;
    }

    // Show loading state
    Swal.fire({
      title: "Submitting...",
      text: "Please wait while we process your request",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const response = await fetch(
        API_ENDPOINTS.APPLY_FORM,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            universityName: collegeName || "General University",
            fullName: formData.name,
            email: formData.email,
            phoneNumber: formData.phone,
            interestedCourse: formData.course,
          }),
        }
      );

      const contentType = response.headers.get("content-type");
      let data;
      
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        // Handle non-JSON response (like the HTML redirect I found)
        const text = await response.text();
        console.error("Non-JSON response received:", text);
        throw new Error("Invalid server response format");
      }

      if (response.ok) {
        setSuccess(true);
        Swal.close();

        Swal.fire({
          icon: "success",
          title: "Submitted Successfully!",
          text: "Our team will contact you soon.",
          timer: 2500,
          showConfirmButton: false,
        });

        setFormData({
          name: "",
          email: "",
          phone: "",
          course: "",
        });

        setTimeout(() => {
          setSuccess(false);
          onOpenChange(false);
        }, 2500);

      } else {
        Swal.close();
        Swal.fire({
          icon: "error",
          title: "Submission Failed",
          text: data?.message || "Something went wrong. Please try again.",
        });
      }

    } catch (error) {
      console.error(error);
      Swal.close();
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Could not connect to the server. Please check your internet or try again later.",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95%] sm:max-w-[420px] max-h-[90vh] overflow-y-auto p-0 border-0 bg-white rounded-2xl">

        {/* SUCCESS SCREEN */}
        {success ? (
          <div className="p-10 text-center">
            <CheckCircle className="mx-auto text-green-500 w-20 h-20 mb-4" />

            <h2 className="text-2xl font-bold text-green-600">
              Submitted Successfully!
            </h2>

            <p className="text-gray-500 mt-2">
              Our team will contact you soon.
            </p>
          </div>
        ) : (
          <>
            {/* HEADER */}
            <div className="bg-gradient-to-r from-[#2B5BA6] to-[#406DBD] px-6 py-6 text-white">
              <DialogHeader>
                <DialogTitle className="text-center text-2xl font-bold">
                  Get Free Counseling
                </DialogTitle>

                <p className="text-center text-sm mt-2 text-blue-100">
                  Selected University:
                </p>

                <p className="text-center text-lg font-semibold text-white">
                  {collegeName}
                </p>
              </DialogHeader>
            </div>

            {/* FORM */}
            <div className="px-6 py-6">
              <form onSubmit={handleSubmit} className="space-y-4">

                {/* NAME */}
                <div>
                  <Label>Full Name *</Label>

                  <Input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <Label>Email *</Label>

                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleEmailChange}
                  />

                  {errors.email && (
                    <p className="text-red-500 text-sm">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* PHONE */}
                <div>
                  <Label>Phone *</Label>

                  <Input
                    required
                    value={formData.phone}
                    onChange={handlePhoneChange}
                  />

                  {errors.phone && (
                    <p className="text-red-500 text-sm">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* COURSE */}
                <div>
                  <Label>Interested Course *</Label>

                  <Select
                    value={formData.course}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        course: value,
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Course" />
                    </SelectTrigger>

                    <SelectContent>
                      {courses.map((course) => (
                        <SelectItem
                          key={course.id}
                          value={course.id}
                        >
                          {course.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600"
                >
                  Submit
                </button>

              </form>
            </div>
          </>
        )}

      </DialogContent>
    </Dialog>
  );
}