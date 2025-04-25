package com.techelevator.controller;

import com.techelevator.Service.MapService;
import org.springframework.web.bind.annotation.*;

@RestController
public class MapController {
    private MapService mapService;

    public MapService getMapService() {
        return mapService;
    }

    public void setMapService(MapService mapService) {
        this.mapService = mapService;
    }

    public MapController(MapService mapService) {
        this.mapService = mapService;
    }

    @RequestMapping(path = "/mapTest", method = RequestMethod.GET)
    public String testMapService(){
        return mapService.debugURL();
    }

    @RequestMapping(path = "/latlong")
    public double[] latlong(@RequestBody String address){
        return mapService.latlong(address);
    }

    @RequestMapping(path = "/mapImage")
    public String getMapImage(@RequestBody String address){
        String pic = "no value";
        double[] latlong = mapService.latlong(address);

        return mapService.getMapPic(latlong);
    }



}
