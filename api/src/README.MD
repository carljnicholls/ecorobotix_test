# README

## Development 

Development of the API is done locally outside of a container. It requires a postgres and redis resource. The .env.example targets the default ports and is compatible with the docker-compose resources in the parent directory.  

1. create a .env from .env.example 
    `cp .env.example .env` 
1. 

to run
```bash 
npm run build | npm run start
```

### Notes 
to add a new route 
1. add to /route directory 
1. register in `route-builder.ts` 

Keep routes simple, handle business logic in services so its easy to test. 


## Testing

### Unit Tests
```bash
    npm run test
```

### Integration 
Open the `./__integration_tests__/bruno` directory in [Bruno](https://www.usebruno.com/), Postman or API Client du jour. 

ID's etc will need to be updated to match your local resources. This can be achieved by querying the DB or checking the network requests in browser dev tools.