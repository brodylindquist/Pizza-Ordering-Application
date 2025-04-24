package com.techelevator.Service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class MapService {

    private final String address = "1600 Amphitheatre Parkway, Mountain View, CA";
    private final String MY_KEY = "FqDkYAYJlvtNA7GEkkjhgfQ9RoVCj2Zh";

    private final String MAPS_URL = "https://api.tomtom.com/search/2/geocode/" + address + ".json?key=" + MY_KEY;

    private final RestClient mapsClient = RestClient.create(String.format(MAPS_URL));

    public String debugURL(){
        return mapsClient.toString();
    }


}
