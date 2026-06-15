How to run:

Start postgres db with this docker command, you will need to have a running docker daemon.
docker compose up db

run frontend with
npm run dev

run api with
npm run dev

I am using pgadmin to view postgres db which I start with docker compose.
API runs on http://localhost:4000/api/devices/
dashboard runs on http://localhost:5173/
swagger documentation runs on http://localhost:4000/api-docs/#/
The api has jest/supertest unit tests and swagger documentation.
I tried to containerize everything nicely so in a real scenario where it would be hosted it could be easily deployed via ci/cd and run on other machines. I also like to have a test db able to be spun up easily for dev using docker compose and seeded with some test data.

One assumption I made in this example was that devices viewed on dashboard would be in the same building, if you wanted to handle devices
across multiple buildings you could do that with another buildings table or you could also do it by network/ip. In a real spec we would probably be keeping much more data for each device, it would be more complicated.
Another assumption I made is that mac addresses will be unique but this may not always be the case.
Mac addresses have same format.
There would be many more device types like humidity sensor etc.
There may be more device states like relative humidity for these sensors that can't be represented in an of/on state and for cameras you might want more info like recording.
You would of course need to properly secure this dashboard with something like password/jwt token but I haven't done this.
There is no pagination of devices - for a warehouse or supermarket with many cameras/sensors this may be nessecary.
No device discovery or anything on local network this is just a barebones api into a database that gives data to a frontend.

If I had more time I would spend some more time on pagination, checking over the api validation/error responses and of course securing the api.
I would also write tests for the frontend if I had more time, but right now this is just a very simple table.
For more functionality you would add the ability to interact with the devices - like turn up temperature on a thermostat. How you interact which each device would also change via brand I assume, so you would want to store a device codes to identify each kind of device.

One challenge I came across is that the frontend also seems to get 'stuck' sometimes when running docker compose to launch dev db/frontend/api at once so I would debug this. This just makes local development simpler if you want to do that in reality you would probably be hosting api/frontend/db seperately. I didn't spend much time on this because it isn't nessecary for the task.
Aditionally the table is not responsive which is nessecary because people would be viewing dashboard on phone/tablet, if I had more time I would make it responsive.
