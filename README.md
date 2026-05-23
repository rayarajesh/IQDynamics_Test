# IQDynamics Notification Message

This is the notification message test assignment project.

## Technologies Used

- .NET 8 Web API
- Entity Framework Core
- SQL Server
- Angular 21
- SCSS
- Lucide icons

## Project Folders

- `api` - backend Web API code
- `web` - Angular frontend code
- `sql` - SQL Server database scripts

## Database Setup

Run this command from the project folder:

```powershell
sqlcmd -S "RAJESH" -U "sa" -P "a" -i "sql\schema.sql"
```

To clear the table and add the sample data again:

```powershell
sqlcmd -S "RAJESH" -U "sa" -P "a" -i "sql\reset-data.sql"
```

The API connection string is in:

```text
api/src/IQDynamics.Notification.Api/appsettings.json
```

## Run the API

```powershell
dotnet run --project api/src/IQDynamics.Notification.Api/IQDynamics.Notification.Api.csproj --launch-profile http
```

API Swagger URL:

```text
http://localhost:5020/swagger
```

## Run the Angular App

```powershell
cd web
npm install
npm start
```

Angular URL:

```text
http://localhost:4200
```

If your Node version is old, use this command instead of `npm start`:

```powershell
npx -p node@22 node .\node_modules\@angular\cli\bin\ng serve
```

## APIs Used

- `GET /api/notification-messages`
- `GET /api/notification-messages/{id}`
- `POST /api/notification-messages`
- `PUT /api/notification-messages/{id}`
- `DELETE /api/notification-messages/{id}`
