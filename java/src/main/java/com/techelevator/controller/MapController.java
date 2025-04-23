package com.techelevator.controller;

import com.techelevator.Service.MapService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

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




}
