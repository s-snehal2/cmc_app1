import { getProfile } from "@/app/api/profile/query";

export default async function ProfileList() {
  const data = await getProfile({
    fName: "",
    lName: "",
    search: "",
  });
  console.log(JSON.stringify(data))
  return (
    <div>
      
    </div>
  );
}