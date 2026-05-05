'use client';
import { FloppyDisk } from '@gravity-ui/icons';
import {
  Button,
  Card,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from '@heroui/react';
import { useRouter } from 'next/navigation';

const NewUserPage = () => {

  const router = useRouter();

  const onSubmit = async (e) => {
    e.preventDefault();
      const formData = new FormData(e.target);
      const newUsers = Object.fromEntries(formData.entries());
      console.log(newUsers);

      //TODO: send newUsers to backend and update the users list in the UI
     const req = await fetch('http://localhost:8000/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newUsers)
      })
      const res = await req.json();
      // console.log('created user', createdUser);
      if(res.success){
        alert("user created successfully!")
        router.push('/user');
      }
  }

  return (
    <div className="flex justify-center items-start min-h-screen my-10 px-4">
      {/* Card-er width ekhane control kora hoyeche (max-w-lg) */}
      <Card className="p-8 w-full max-w-lg shadow-lg"> 
        <div className="w-full">
          <h2 className="text-2xl font-bold mb-6">Create a New User</h2>
          
          <Form className="w-full" onSubmit={onSubmit}>
            <Fieldset className="w-full space-y-6">
              <div>
                <Fieldset.Legend className="text-lg font-semibold">Profile Settings</Fieldset.Legend>
                <Description>Update your profile information.</Description>
              </div>
              
              <FieldGroup className="w-full space-y-5">
                <TextField className="w-full" isRequired name="name">
                  <Label>Name</Label>
                  <Input placeholder="John Doe" variant="bordered" className="bg-white" />
                  <FieldError />
                </TextField>

                <TextField className="w-full" isRequired name="email" type="email">
                  <Label>Email</Label>
                  <Input placeholder="john@example.com" variant="bordered" className="bg-white"  />
                  <FieldError />
                </TextField>
              </FieldGroup>

              <Fieldset.Actions className="pt-4 flex justify-start gap-3">
                <Button type="submit" color="primary" className="px-6">
                  <FloppyDisk />
                  Create User
                </Button>
                <Button type="reset" variant="light">
                  Cancel
                </Button>
              </Fieldset.Actions>
            </Fieldset>
          </Form>
        </div>
      </Card>
    </div>
  );
};

export default NewUserPage;