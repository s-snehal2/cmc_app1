import { db } from "@/db";
import { Profile, profile } from "@/db/schema";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const getAllUsers = async (): Promise<Profile[]> => {
  return db.select().from(profile);
};

export default async function Page() {
  const users = await getAllUsers();

  return (
    <Table>
      {/* <TableCaption>List of all users.</TableCaption> */}

      <TableHeader>
        <TableRow>
          <TableHead>First Name</TableHead>
          <TableHead>Last Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Mobile No</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell className="font-medium">
              {user.fname}
            </TableCell>

            <TableCell>{user.lname}</TableCell>

            <TableCell>{user.email}</TableCell>

            <TableCell>{user.mobile_no}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}