## How to start database.
to start the local postgress database, you can open a seperate terminal and run this docker command: 
```powershell
 docker run --name swapclub-postgres -e POSTGRES_USER=swapclub -e POSTGRES_PASSWORD=swapclub -e POSTGRES_DB=swapclub_dev -p 5432:5432 -d postgres:16

```
also make sure you have the newest env file with the correct database url. 

## build database locally 
after starting the db. you need to build it from the prismafile. you do that by running these commands: 
```powershell
npx prisma generate `
npx prisma migrate dev
```

## create test users in db
After starting the local db it wil have no data. to insert some dummy data, you can run the seed.ts file. If you want you can add your own custom users to it. you run the seed.ts file with `npm run prisma:seed`

## start the backend
After all this you can start the backend with `npm run dev` and check if its running by fetching the */health* endpoint. if that returns ok you got a working backend.