# Build stage
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Copy solution and project files
COPY Ephyx.sln .
COPY src/Ephyx.Domain/Ephyx.Domain.csproj src/Ephyx.Domain/
COPY src/Ephyx.Application/Ephyx.Application.csproj src/Ephyx.Application/
COPY src/Ephyx.Infrastructure/Ephyx.Infrastructure.csproj src/Ephyx.Infrastructure/
COPY src/Ephyx.API/Ephyx.API.csproj src/Ephyx.API/
COPY tests/Ephyx.Tests/Ephyx.Tests.csproj tests/Ephyx.Tests/

# Restore dependencies
RUN dotnet restore

# Copy source code
COPY . .

# Build and publish
RUN dotnet publish src/Ephyx.API/Ephyx.API.csproj -c Release -o /app/publish

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app

# Copy published app
COPY --from=build /app/publish .

# Expose port
EXPOSE 8080

# Run the application
ENTRYPOINT ["dotnet", "Ephyx.API.dll"]
