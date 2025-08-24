import bcrypt from 'bcrypt';
const saltRounds = 10;
export const hashPassword=async(password)=>{
    try{
        const hash=await bcrypt.hash(password,saltRounds);
        return hash;

    }catch(error){
        console.log(error);
    }
};
export const comparePassword=async(password,hashedPassword)=>{
    return bcrypt.compare(password,hashedPassword);
};