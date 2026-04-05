export const Profile = () => {
    const name = "Prasad";
    const role = "Software Engineer";
    const yearsOfExperience = 5;
    const isAvailableForHire = true;

  return (
    <div>    
        <h1>Profile Component</h1>
        <p>Name: {name}</p>
        <p>Role: {role}</p>
        <p>Years of Experience: {yearsOfExperience}</p>
        <p>Available for Hire: {isAvailableForHire ? "Yes" : "No"}</p>
        <p>Started in {new Date().getFullYear() - yearsOfExperience}    </p>
        <p>Contact: {name.toLowerCase().replace(" ", ".")}@email.com</p>
    </div>
)
}