package com.techelevator.Service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class MapService {

    private final String MAPS_API = "https://api.tomtom.com/map/1/tile/basic/main/0/0/0.png?view=Unified&key=FqDkYAYJlvtNA7GEkkjhgfQ9RoVCj2Zh";
    private final String MY_KEY = "FqDkYAYJlvtNA7GEkkjhgfQ9RoVCj2Zh";

    private final RestClient mapsClient = RestClient.create(String.format(MAPS_API));

    public String debugURL(){
        return mapsClient.toString();
    }


}
