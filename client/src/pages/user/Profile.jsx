

// common components or auth context 
import { Loader } from "../../components/common/Elements";
import { useAuth } from "../../context/AuthContext";

// Profile Components 
import { ProfileHeader } from "../../components/profile/ProfileHeader.jsx";
import { ProfilePicture } from "../../components/profile/ProfilePicture.jsx";
import { ProfileDetails } from "../../components/profile/ProfileDetails.jsx";
import { ProfileEdit } from "../../components/profile/ProfileEdit.jsx";

// profile context 
import { useProfile } from "../../context/ProfileContext.jsx";

// Profile page 
export const Profile = () => {
  const { loading } = useAuth();
  const { profileEditMode } = useProfile();
  if (loading) {
    return <Loader message={"Loading your profile details"} />;
  }

  return (
    <div className="w-full h-screen bg-[#FFFFFF]">
      {/* header of the profile page  */}
      <ProfileHeader />
      {
        // profile mode conditional rendering for the page like profile page and edit mode
        !profileEditMode ?
          <>
            {/* the profile page where user profile details are shown */}
            <ProfilePicture />
            <ProfileDetails />
          </> :
          // profile edit page , where owner user can modify it accounts details 
          <ProfileEdit />
      }
    </div>
  );
};
