import {PrismaClient} from "@prisma/client";

const prisma=new PrismaClient();

async function main(){
    try {
        
        const user=await prisma.user.deleteMany()
    }catch(error){
        console.log(error)
    }

}
main();
