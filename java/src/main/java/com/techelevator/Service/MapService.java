package com.techelevator.Service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

@Service
public class MapService {
    HttpClient client = HttpClient.newBuilder()
            .build();


    private final String address = "1600 Amphitheatre Parkway, Mountain View, CA";
    private final String MY_KEY = "FqDkYAYJlvtNA7GEkkjhgfQ9RoVCj2Zh";
    private final String MAP_URL_2 = "https://api.tomtom.com/map/1/staticimage" +
            "?key=FqDkYAYJlvtNA7GEkkjhgfQ9RoVCj2Zh&zoom=17&center=";
            //-111.88545176552284,40.37265636145434

    private final String MAPS_URL = "https://api.tomtom.com/search/2/geocode/";
    // + address + ".json?key=" + MY_KEY;

    private final RestClient mapsClient = RestClient.create(String.format(MAPS_URL));

    public String debugURL(){
        return mapsClient.toString();
    }

    public double[] latlong(String address){
        String latitude = "no";
        String longitude = "value";
        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(MAPS_URL + address + ".json?key=" + MY_KEY))
                    .GET()
                    .build();

            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());

            String[] responseStrings = response.body().split("\"");
            for (int i = 0; i<responseStrings.length; i++){
                if (responseStrings[i].equals("lat")){
                    latitude = responseStrings[i+1].replace(",","").replace(":","");
                }
                if (responseStrings[i].equals("lon")){
                    longitude = responseStrings[i+1].replace(",","").replace(":","")
                            .replaceAll("}", "").replaceAll("]","");
                }
            }

            return new double[]{Double.parseDouble(latitude), Double.parseDouble(longitude)};
        } catch (IOException | InterruptedException e) {
            throw new RuntimeException(e);
        }
    }

    public String getMapPic(double[] latlong){
        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(MAP_URL_2 + latlong[1]+","+latlong[0]))
                    .GET()
                    .build();

            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());

            System.out.println(response.body());
            System.out.println(response.statusCode());
            System.out.println(request.uri());

            return response.body();

        } catch (IOException | InterruptedException e) {
            throw new RuntimeException(e);
        }

    }

}
