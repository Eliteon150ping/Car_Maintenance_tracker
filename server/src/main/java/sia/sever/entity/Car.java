package sia.sever.entity;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "car")
public class Car {

    //Fields
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String brand;

    @Column(nullable = false)
    private String model;

    @Column(nullable = false)
    private int year;

    @Column(nullable = false)
    private String colour;

    @Column(nullable = false)
    private int currentMileage;

    @Column(name = "car_image_url", columnDefinition = "TEXT")
    private String carImageUrl;

    @Column(name = "car_image_public_id")
    private String carImagePublicId;

    // Many cars belong to one user
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // A Car can have multiple services over time
    @OneToMany(mappedBy = "car", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ServiceHistory> serviceHistories = new ArrayList<>();

    public void addServiceHistory(ServiceHistory serviceHistory) {
        serviceHistories.add(serviceHistory);
        serviceHistory.setCar(this);
    }

    public void removeServiceHistory(ServiceHistory serviceHistory) {
        serviceHistories.remove(serviceHistory);
        serviceHistory.setCar(null);
    }

    //Constructor
    public Car(){}
    public Car(String brand,
               String model,
               int year,
               String colour,
               int currentMileage,
               String carImageUrl,
               User user) {

        this.brand = brand;
        this.model = model;
        this.year = year;
        this.colour = colour;
        this.currentMileage = currentMileage;
        this.carImageUrl = carImageUrl;
        this.user = user;
    }

    //Getters
    public Long getId(){
        return id;
    }

    public String getBrand(){
        return brand;
    }

    public String getModel(){
        return model;
    }

    public int getYear(){
        return year;
    }

    public String getColour(){
        return colour;
    }

    public int getCurrentMileage(){
        return currentMileage;
    }

    public String getCarImageUrl(){
        return carImageUrl;
    }

    public User getUser() {
        return user;
    }

    public String getCarImagePublicId() {
        return carImagePublicId;
    }

    //Setters
    public void setBrand(String brand){
        this.brand = brand;
    }

    public void setModel(String model){
        this.model = model;
    }

    public void setYear(int year){
        this.year = year;
    }

    public void setColour(String colour){
        this.colour = colour;
    }

    public void setCurrentMileage(int currentMileage){
        this.currentMileage = currentMileage;
    }

    public void setCarImageUrl(String carImageUrl){
        this.carImageUrl = carImageUrl;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public void setCarImagePublicId(String carImagePublicId) {
        this.carImagePublicId = carImagePublicId;
    }
}
/*

Json format body for a car:

{

"brand":  "",
"model":  "",
"year":   ,
"colour": "",
"currentMileage":

}

*/